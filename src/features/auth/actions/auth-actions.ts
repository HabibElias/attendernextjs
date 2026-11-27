'use server';

import 'server-only';
import { actionResult } from '@/server/actions/result';
import { loginInput, signupInput } from '@/lib/contracts/auth';
import type {
  OnboardingGoal,
  WorkflowPreference,
} from '@/lib/contracts/profile';
import { setupProfileInput } from '@/lib/contracts/profile';

type LoginPayload = {
  email: string;
  password: string;
};

type SignupPayload = {
  email: string;
  password: string;
  fullName: string;
};

type OnboardingPayload = {
  userId: string;
  role: 'teacher' | 'student';
  goal?: OnboardingGoal;
  preference?: WorkflowPreference;
  department?: string;
  courseName?: string;
  courseCode?: string;
  courseRoom?: string;
};

export async function loginAction(payload: LoginPayload) {
  return actionResult(async () => {
    const parsed = loginInput.parse(payload);
    const isTeacher = parsed.email.toLowerCase().includes('teacher');

    return {
      user: {
        id: '11111111-1111-4111-8111-111111111111',
        email: parsed.email,
        fullName: isTeacher ? 'Prof. Eleanor Vance' : 'David Miller',
        role: isTeacher ? ('teacher' as const) : ('student' as const),
        profileComplete: true,
      },
      redirectUrl: isTeacher
        ? '/dashboard?role=teacher'
        : '/dashboard?role=student',
    };
  });
}

export async function signupAction(payload: SignupPayload) {
  return actionResult(async () => {
    const parsed = signupInput.parse(payload);

    return {
      user: {
        id: '22222222-2222-4222-8222-222222222222',
        email: parsed.email,
        fullName: parsed.fullName,
        role: null,
        profileComplete: false,
      },
      redirectUrl: '/onboarding',
    };
  });
}

export async function completeOnboardingAction(payload: OnboardingPayload) {
  return actionResult(async () => {
    const parsed = setupProfileInput.parse(payload);

    return {
      userId: parsed.userId,
      role: parsed.role,
      goal: parsed.goal ?? null,
      preference: parsed.preference ?? null,
      department: parsed.department ?? null,
      courseCode: parsed.courseCode ?? null,
      courseName: parsed.courseName ?? null,
      courseRoom: parsed.courseRoom ?? null,
      redirectUrl:
        parsed.role === 'teacher'
          ? '/dashboard?role=teacher'
          : '/dashboard?role=student',
    };
  });
}
