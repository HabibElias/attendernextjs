'use server';

import { revalidatePath } from 'next/cache';
import { mfaCodeInput, mfaDisableInput } from '@/lib/contracts/auth';
import type { MfaSetup } from '@/lib/types/security';
import { actionResult } from '@/server/actions/result';
import { goRequest } from '@/server/dal/go-client';

const PAGE = '/account/security';

export async function beginMfaSetupAction() {
  return actionResult(() =>
    goRequest<MfaSetup>('/account/mfa/setup', { method: 'POST' }),
  );
}

// No revalidatePath here: re-rendering the page would swap the setup flow for
// the manage view before the one-time backup codes are shown. The flow
// reloads the page itself once the user has saved them.
export async function confirmMfaSetupAction(payload: unknown) {
  return actionResult(() =>
    goRequest<{ codes: string[] }>('/account/mfa/enable', {
      method: 'POST',
      body: mfaCodeInput.parse(payload),
    }),
  );
}

export async function regenerateBackupCodesAction(payload: unknown) {
  return actionResult(async () => {
    const res = await goRequest<{ codes: string[] }>(
      '/account/mfa/backup-codes',
      { method: 'POST', body: mfaCodeInput.parse(payload) },
    );
    revalidatePath(PAGE);
    return res;
  });
}

export async function disableMfaAction(payload: unknown) {
  return actionResult(async () => {
    const res = await goRequest<{ message: string }>('/account/mfa/disable', {
      method: 'POST',
      body: mfaDisableInput.parse(payload),
    });
    revalidatePath(PAGE);
    return res;
  });
}
