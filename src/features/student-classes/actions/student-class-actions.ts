'use server';

import { revalidatePath } from 'next/cache';
import {
  createJoinRequestInput,
  joinClassInput,
} from '@/lib/contracts/classes';
import type { ClassroomItem, JoinRequestItem } from '@/lib/types/attender';
import { actionResult } from '@/server/actions/result';
import { goRequest } from '@/server/dal/go-client';

export async function joinClassAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = joinClassInput.parse(payload);
    const joined = await goRequest<ClassroomItem>('/classes/join', {
      method: 'POST',
      body: { courseCode: parsed.courseCode },
    });
    revalidatePath('/classes');
    revalidatePath('/dashboard');
    revalidatePath('/calendar');
    return joined;
  });
}

export async function requestJoinClassAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = createJoinRequestInput.parse(payload);
    const requested = await goRequest<JoinRequestItem>(
      '/classes/join-requests',
      {
        method: 'POST',
        body: {
          classId: parsed.classId,
          note: parsed.note,
        },
      },
    );
    revalidatePath('/classes');
    revalidatePath('/dashboard');
    revalidatePath('/calendar');
    return requested;
  });
}
