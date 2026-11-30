'use server';

import { revalidatePath } from 'next/cache';
import { submitAttendanceInput } from '@/lib/contracts/attendance';
import { actionResult } from '@/server/actions/result';
import { goRequest } from '@/server/dal/go-client';
import { mapGoReceipt, type RawGoReceipt } from '@/server/dal/go-mappers';

export async function submitCheckInAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = submitAttendanceInput.parse(payload);
    const receipt = await goRequest<RawGoReceipt>('/attendance/checkin', {
      method: 'POST',
      body: {
        code: parsed.code,
        channel: parsed.channel ?? 'code',
        distanceMeters: parsed.distanceMeters ?? 14,
      },
    });
    revalidatePath('/scan');
    revalidatePath('/dashboard');
    revalidatePath('/classes');
    revalidatePath('/calendar');
    return mapGoReceipt(receipt);
  });
}
