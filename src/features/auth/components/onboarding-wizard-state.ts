'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import type { CreateClassInputPayload } from '@/components/app/use-class-mutations';
import { clearOnboardingSeed } from '@/lib/mock/onboarding-store';
import type { AppRole } from '@/lib/types/attender';
import { completeOnboardingAction } from '../actions/auth-actions';

export type OnboardingStep = 1 | 2 | 3 | 4;

interface FinishPayload {
  userId?: string;
  role: AppRole;
  department: string;
  draftCourse: CreateClassInputPayload | null;
  requestedClassIds: number[];
}

async function submitOnboarding(input: FinishPayload) {
  const res = await completeOnboardingAction({
    userId: input.userId,
    role: input.role,
    department: input.department.trim() || undefined,
    course:
      input.role === 'teacher' && input.draftCourse
        ? {
            code: input.draftCourse.code,
            name: input.draftCourse.name,
            room: input.draftCourse.room,
            instructorName: input.draftCourse.instructorName,
            schedules: input.draftCourse.schedules,
            initialStudent: input.draftCourse.initialStudent,
            bulkEmails: input.draftCourse.bulkEmails,
          }
        : undefined,
    requestedClassIds:
      input.role === 'student' && input.requestedClassIds.length > 0
        ? input.requestedClassIds
        : undefined,
  });
  if (res.error) return { error: res.error.message, redirectUrl: null };
  clearOnboardingSeed();
  return { error: null, redirectUrl: res.data?.redirectUrl ?? '/dashboard' };
}

function useWizardSubmission(userId?: string) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function runComplete(input: Omit<FinishPayload, 'userId'>) {
    setError(null);
    startTransition(async () => {
      const out = await submitOnboarding({ userId, ...input });
      if (out.error) {
        setError(out.error);
        toast.error(out.error);
      } else if (out.redirectUrl) {
        toast.success('Workspace ready!');
        router.push(out.redirectUrl);
      }
    });
  }

  return { error, isPending, runComplete };
}

export function useOnboardingWizard(
  initialFirstName = '',
  initialFullName = '',
  userId?: string,
) {
  const [step, setStepState] = useState<OnboardingStep>(1);
  const [maxVisited, setMaxVisited] = useState<OnboardingStep>(1);
  const [role, setRole] = useState<AppRole | null>(null);
  const [department, setDepartment] = useState('Computer Science');
  const [draftCourse, setDraftCourse] =
    useState<CreateClassInputPayload | null>(null);
  const [requestedClassIds, setRequestedClassIds] = useState<number[]>([]);
  const submission = useWizardSubmission(userId);

  const setStep = (next: OnboardingStep) => {
    setStepState(next);
    setMaxVisited((prev) => (next > prev ? next : prev));
  };

  return {
    step,
    maxVisited,
    role,
    department,
    draftCourse,
    requestedClassIds,
    firstName: initialFirstName,
    fullName: initialFullName,
    error: submission.error,
    isPending: submission.isPending,
    setStep,
    selectRole: (picked: AppRole) => {
      setRole(picked);
      setDepartment(
        picked === 'teacher' ? 'Computer Science' : 'B.Sc. Computer Science',
      );
      setStep(2);
    },
    setDepartment,
    setDraftCourse,
    toggleRequestedClass: (id: number) =>
      setRequestedClassIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      ),
    clearRequestedClasses: () => setRequestedClassIds([]),
    handleComplete: () =>
      role &&
      submission.runComplete({
        role,
        department,
        draftCourse,
        requestedClassIds,
      }),
  };
}
