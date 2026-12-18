'use server';

import { revalidatePath } from 'next/cache';
import { loginInput, mfaLoginInput, signupInput } from '@/lib/contracts/auth';
import { setupProfileInput } from '@/lib/contracts/profile';
import type { UserProfileState } from '@/lib/types/attender';
import { actionResult } from '@/server/actions/result';
import { clearAuthCookies, setAuthCookies } from '@/server/dal/cookies';
import { goRequest } from '@/server/dal/go-client';
import {
  clearMfaChallenge,
  setMfaChallenge,
  takeMfaChallenge,
} from '@/server/dal/mfa-cookie';
import { redirectAfterLogin, type GoAuthResponse } from './auth-redirect';

interface GoOnboardingResponse extends UserProfileState {
  accessToken?: string;
}

async function finishLogin(res: GoAuthResponse) {
  if (!res.accessToken || !res.refreshToken) {
    throw new Error('UNAUTHENTICATED');
  }
  await setAuthCookies(res.accessToken, res.refreshToken);
  revalidatePath('/', 'layout');
  return { mfaRequired: false, redirectUrl: redirectAfterLogin(res) };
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
    if (res.mfaRequired && res.mfaToken) {
      await setMfaChallenge(res.mfaToken);
      return { mfaRequired: true, redirectUrl: null };
    }
    return finishLogin(res);
  });
}

export async function verifyMfaLoginAction(payload: unknown) {
  return actionResult(async () => {
    const mfaToken = await takeMfaChallenge();
    if (!mfaToken) throw new Error('UNAUTHENTICATED');
    const parsed = mfaLoginInput.parse({
      ...(payload as object),
      mfaToken,
    });
    const res = await goRequest<GoAuthResponse>('/auth/mfa/verify', {
      method: 'POST',
      body: parsed,
      auth: false,
      retryOn401: false,
    });
    await clearMfaChallenge();
    return finishLogin(res);
  });
}

export async function signupAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = signupInput.parse(payload);
    const res = await goRequest<{ message: string }>('/auth/signup', {
      method: 'POST',
      body: parsed,
      auth: false,
      retryOn401: false,
    });
    return { message: res.message, redirectUrl: '/check-email' };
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
      body: parsed,
    });
    if (res.accessToken) await setAuthCookies(res.accessToken);
    revalidatePath('/', 'layout');
    return { ...res, redirectUrl: '/dashboard' };
  });
}
