'use server';

import { revalidatePath } from 'next/cache';
import { loginInput, signupInput } from '@/lib/contracts/auth';
import { setupProfileInput } from '@/lib/contracts/profile';
import type { UserProfileState } from '@/lib/types/attender';
import { actionResult } from '@/server/actions/result';
import { clearAuthCookies, setAuthCookies } from '@/server/dal/cookies';
import { goRequest } from '@/server/dal/go-client';

interface GoAuthResponse {
  accessToken: string;
  refreshToken: string;
  user: UserProfileState;
}

interface GoOnboardingResponse extends UserProfileState {
  accessToken?: string;
}

export async function loginAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = loginInput.parse(payload);
    const res = await goRequest<GoAuthResponse>('/auth/login', {
      method: 'POST',
      body: parsed,
      auth: false,
      retryOn401: false,
    });
    await setAuthCookies(res.accessToken, res.refreshToken);
    revalidatePath('/', 'layout');
    return {
      user: res.user,
      redirectUrl: res.user.profileComplete ? '/dashboard' : '/onboarding',
    };
  });
}

export async function signupAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = signupInput.parse(payload);
    const res = await goRequest<GoAuthResponse>('/auth/signup', {
      method: 'POST',
      body: parsed,
      auth: false,
      retryOn401: false,
    });
    await setAuthCookies(res.accessToken, res.refreshToken);
    revalidatePath('/', 'layout');
    return { user: res.user, redirectUrl: '/onboarding' };
  });
}

export async function logoutAction() {
  return actionResult(async () => {
    try {
      await goRequest('/auth/logout', { method: 'POST', retryOn401: false });
    } catch {
      // Clear local session cookies even if backend token already expired.
    }
    await clearAuthCookies();
    revalidatePath('/', 'layout');
    return { signedOut: true, redirectUrl: '/login' };
  });
}

export async function completeOnboardingAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = setupProfileInput.parse(payload);
    const res = await goRequest<GoOnboardingResponse>('/profile/onboarding', {
      method: 'POST',
      body: {
        role: parsed.role,
        goal: parsed.goal,
        preference: parsed.preference,
        department: parsed.department,
        courseName: parsed.courseName,
        courseCode: parsed.courseCode,
        courseRoom: parsed.courseRoom,
        course: parsed.course,
        requestedClassIds: parsed.requestedClassIds,
      },
    });
    if (res.accessToken) {
      await setAuthCookies(res.accessToken);
    }
    revalidatePath('/', 'layout');
    return { ...res, redirectUrl: '/dashboard' };
  });
}
