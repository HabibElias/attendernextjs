'use server';

import { revalidatePath } from 'next/cache';
import {
  createExcuseRequestInput,
  reviewExcuseRequestInput,
} from '@/lib/contracts/requests';
import { actionResult } from '@/server/actions/result';
import { goRequest } from '@/server/dal/go-client';
import { mapGoRequest, type RawGoRequest } from '@/server/dal/go-mappers';

function revalidateRequestPaths() {
  revalidatePath('/requests');
  revalidatePath('/dashboard');
  revalidatePath('/sessions');
}

export async function createExcuseRequestAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = createExcuseRequestInput.parse(payload);
    const created = await goRequest<RawGoRequest>('/requests', {
      method: 'POST',
      body: parsed,
    });
    revalidateRequestPaths();
    return mapGoRequest(created);
  });
}

export async function reviewExcuseRequestAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = reviewExcuseRequestInput.parse(payload);
    const updated = await goRequest<RawGoRequest>(
      `/requests/${encodeURIComponent(parsed.requestId)}/review`,
      {
        method: 'PATCH',
        body: { decision: parsed.decision },
      },
    );
    revalidateRequestPaths();
    return mapGoRequest(updated);
  });
}
