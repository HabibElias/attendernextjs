'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { roleChangeInput, userStatusInput } from '@/lib/contracts/admin';
import type { RoleRequest } from '@/lib/types/security';
import { actionResult } from '@/server/actions/result';
import { goRequest } from '@/server/dal/go-client';

export async function unlockUserAction(payload: unknown) {
  return actionResult(async () => {
    const id = z.uuid().parse(payload);
    await goRequest(`/admin/users/${id}/unlock`, { method: 'POST' });
    revalidatePath('/admin/users');
    return { unlocked: true };
  });
}

export async function setUserStatusAction(payload: unknown) {
  return actionResult(async () => {
    const { userId, ...body } = userStatusInput.parse(payload);
    await goRequest(`/admin/users/${userId}/status`, { method: 'PATCH', body });
    revalidatePath('/admin', 'layout');
    return { disabled: body.disabled };
  });
}

/** Opens a role change for another user; a second admin must approve it. */
export async function proposeRoleChangeAction(payload: unknown) {
  return actionResult(async () => {
    const res = await goRequest<RoleRequest>('/account/role-requests', {
      method: 'POST',
      body: roleChangeInput.parse(payload),
    });
    revalidatePath('/admin', 'layout');
    return res;
  });
}
