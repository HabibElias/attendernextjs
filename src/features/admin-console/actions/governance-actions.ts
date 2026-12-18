'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import {
  accessReviewInput,
  backupNameInput,
  roleReviewInput,
} from '@/lib/contracts/admin';
import type {
  BackupInfo,
  IntegrityReport,
  RestoreReport,
} from '@/lib/types/security';
import { actionResult } from '@/server/actions/result';
import { goRequest } from '@/server/dal/go-client';

export async function reviewRoleRequestAction(payload: unknown) {
  return actionResult(async () => {
    const { requestId, ...body } = roleReviewInput.parse(payload);
    await goRequest(`/admin/role-requests/${requestId}/review`, {
      method: 'PATCH',
      body,
    });
    revalidatePath('/admin', 'layout');
    return { status: body.decision };
  });
}

export async function acknowledgeAlertAction(payload: unknown) {
  return actionResult(async () => {
    const id = z.uuid().parse(payload);
    await goRequest(`/admin/alerts/${id}/ack`, { method: 'PATCH' });
    revalidatePath('/admin', 'layout');
    return { acknowledged: true };
  });
}

export async function createBackupAction() {
  return actionResult(async () => {
    const res = await goRequest<BackupInfo>('/admin/backups', {
      method: 'POST',
    });
    revalidatePath('/admin', 'layout');
    return res;
  });
}

export async function testRestoreAction(payload: unknown) {
  return actionResult(async () => {
    const { name } = backupNameInput.parse({ name: payload });
    return goRequest<RestoreReport>(`/admin/backups/${name}/verify`, {
      method: 'POST',
    });
  });
}

export async function verifyAuditChainAction() {
  return actionResult(() =>
    goRequest<IntegrityReport>('/admin/audit-logs/verify'),
  );
}

export async function completeAccessReviewAction(payload: unknown) {
  return actionResult(async () => {
    const res = await goRequest('/admin/access-review', {
      method: 'POST',
      body: accessReviewInput.parse(payload),
    });
    revalidatePath('/admin', 'layout');
    return res;
  });
}
