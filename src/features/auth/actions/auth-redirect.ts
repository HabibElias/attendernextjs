import type { UserProfileState } from '@/lib/types/attender';

export interface GoAuthUser extends Omit<UserProfileState, 'role'> {
  role: string;
}

export interface GoAuthResponse {
  accessToken?: string;
  refreshToken?: string;
  user?: GoAuthUser;
  mfaRequired?: boolean;
  mfaToken?: string;
  mfaSetupRequired?: boolean;
}

/** Chooses the landing page after a completed sign-in. */
export function redirectAfterLogin(res: GoAuthResponse): string {
  const user = res.user;
  if (res.mfaSetupRequired) return '/account/security?setup=mfa';
  if (user?.role === 'admin') return '/admin';
  return user?.profileComplete ? '/dashboard' : '/onboarding';
}
