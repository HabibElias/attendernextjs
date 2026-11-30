'use server';

import { revalidatePath } from 'next/cache';
import { updateProfileInput } from '@/lib/contracts/profile';
import type { UserProfileState } from '@/lib/types/attender';
import { actionResult } from '@/server/actions/result';
import { goRequest } from '@/server/dal/go-client';

export async function updateProfileAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = updateProfileInput.parse(payload);
    const updated = await goRequest<UserProfileState>('/profile', {
      method: 'PUT',
      body: parsed,
    });
    revalidatePath('/profile');
    revalidatePath('/dashboard');
    return updated;
  });
}
