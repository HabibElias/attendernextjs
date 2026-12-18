'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { roleChangeInput } from '@/lib/contracts/admin';
import { changePasswordInput } from '@/lib/contracts/auth';
import type { RoleRequest } from '@/lib/types/security';
import { actionResult } from '@/server/actions/result';
import { clearAuthCookies } from '@/server/dal/cookies';
import { goRequest } from '@/server/dal/go-client';

const PAGE = '/account/security';

export async function changePasswordAction(payload: unknown) {
  return actionResult(async () => {
    const res = await goRequest<{ message: string }>('/account/password', {
      method: 'PUT',
      body: changePasswordInput.parse(payload),
    });
    revalidatePath(PAGE);
    return res;
  });
}

export async function revokeSessionAction(payload: unknown) {
  return actionResult(async () => {
    const id = z.uuid().parse(payload);
    await goRequest(`/account/sessions/${id}`, { method: 'DELETE' });
    revalidatePath(PAGE);
    return { revoked: true };
  });
}

export async function logoutEverywhereAction() {
  return actionResult(async () => {
    await goRequest('/auth/logout-all', { method: 'POST', retryOn401: false });
    await clearAuthCookies();
    return { redirectUrl: '/login' };
  });
}

export async function requestRoleChangeAction(payload: unknown) {
  return actionResult(async () => {
    const res = await goRequest<RoleRequest>('/account/role-requests', {
      method: 'POST',
      body: roleChangeInput.parse(payload),
    });
    revalidatePath(PAGE);
    revalidatePath('/admin', 'layout');
    return res;
  });
}
