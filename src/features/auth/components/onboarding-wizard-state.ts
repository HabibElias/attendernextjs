'use client';

import { useState, useSyncExternalStore, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import type {
  OnboardingGoal,
  WorkflowPreference,
} from '@/lib/contracts/profile';
import type { AppRole } from '@/lib/mock/app-data';
import {
  STUDENT_STARTER_PRESETS,
  TEACHER_STARTER_PRESETS,
} from '@/lib/mock/onboarding-options';
import {
  readOnboardingSeed,
  subscribeOnboardingSeed,
  writeOnboardingSeed,
} from '@/lib/mock/onboarding-store';
import { writeMockRole } from '@/lib/mock/role-store';
import { completeOnboardingAction } from '../actions/auth-actions';
import type { PersonalizeSubStep } from './onboarding-step-personalize';
import type { QuickSetupValues } from './onboarding-step-setup';

export function defaultSetupForRole(role: AppRole): QuickSetupValues {
  const preset =
    role === 'teacher'
      ? TEACHER_STARTER_PRESETS[0]
      : STUDENT_STARTER_PRESETS[0];
  return {
    department: preset.department,
    courseName: preset.name,
    courseCode: preset.code,
    courseRoom: preset.room,
  };
}

function readDraftFirstName() {
  const fullName = readOnboardingSeed()?.fullName?.trim();
  return fullName ? fullName.split(/\s+/)[0] : '';
}

async function submitAndPersistOnboarding(input: {
  role: AppRole;
  goal?: OnboardingGoal;
  preference?: WorkflowPreference;
  setup: QuickSetupValues;
}) {
  const payload = {
    role: input.role,
    goal: input.goal,
    preference: input.preference,
    department: input.setup.department,
    courseName: input.setup.courseName,
    courseCode: input.setup.courseCode,
    courseRoom: input.setup.courseRoom,
  };
  const res = await completeOnboardingAction({
    userId: '22222222-2222-4222-8222-222222222222',
    ...payload,
  });
  if (res.error) return { error: res.error.message, redirectUrl: null };
  writeMockRole(input.role);
  writeOnboardingSeed({ ...payload, completedAt: new Date().toISOString() });
  return { error: null, redirectUrl: res.data?.redirectUrl ?? null };
}

function useWizardNavigation() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [subStep, setSubStep] = useState<PersonalizeSubStep>('role');
  const [maxVisited, setMaxVisited] = useState<1 | 2 | 3 | 4>(1);

  const goToStep = (next: 1 | 2 | 3 | 4) => {
    setStep(next);
    setMaxVisited((prev) => (next > prev ? next : prev));
  };

  const handleBackFromPersonalize = () => {
    if (subStep === 'preference') setSubStep('goal');
    else if (subStep === 'goal') setSubStep('role');
    else setStep(1);
  };

  return {
    step,
    subStep,
    maxVisited,
    goToStep,
    setStep,
    setSubStep,
    handleBackFromPersonalize,
  };
}

export function useOnboardingWizard() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const firstName = useSyncExternalStore(
    subscribeOnboardingSeed,
    readDraftFirstName,
    () => '',
  );
  const nav = useWizardNavigation();
  const [role, setRole] = useState<AppRole | null>(null);
  const [goal, setGoal] = useState<OnboardingGoal | undefined>();
  const [preference, setPreference] = useState<
    WorkflowPreference | undefined
  >();
  const [setup, setSetup] = useState<QuickSetupValues>(() =>
    defaultSetupForRole('teacher'),
  );
  const [error, setError] = useState<string | null>(null);

  const handleSelectRole = (picked: AppRole) => {
    setRole(picked);
    setGoal(undefined);
    setPreference(undefined);
    setSetup(defaultSetupForRole(picked));
    nav.setSubStep('goal');
  };

  const handleComplete = () => {
    setError(null);
    startTransition(async () => {
      const outcome = await submitAndPersistOnboarding({
        role: role ?? 'teacher',
        goal,
        preference,
        setup,
      });
      if (outcome.error) setError(outcome.error);
      else if (outcome.redirectUrl) router.push(outcome.redirectUrl);
    });
  };

  return {
    firstName,
    ...nav,
    role,
    goal,
    preference,
    setup,
    error,
    isPending,
    setGoal,
    setPreference,
    setSetup,
    handleSelectRole,
    handleComplete,
  };
}
