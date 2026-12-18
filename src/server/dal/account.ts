import 'server-only';
import type { UserProfileState } from '@/lib/types/attender';
import type {
  AccountSecurityData,
  AccountSession,
  RoleRequest,
  SecurityStatus,
} from '@/lib/types/security';
import { safeArray } from './go-mappers';
import { goRequest } from './go-client';

/** Loads everything the account security page renders in one round. */
export async function loadAccountSecurity(): Promise<AccountSecurityData> {
  const [profile, status, sessions, roleRequests] = await Promise.all([
    goRequest<UserProfileState>('/profile'),
    goRequest<SecurityStatus>('/account/security'),
    goRequest<AccountSession[]>('/account/sessions'),
    goRequest<RoleRequest[]>('/account/role-requests'),
  ]);
  return {
    profile,
    status,
    sessions: safeArray(sessions),
    roleRequests: safeArray(roleRequests),
  };
}
