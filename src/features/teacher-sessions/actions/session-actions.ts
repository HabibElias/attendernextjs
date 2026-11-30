'use server';

import { revalidatePath } from 'next/cache';
import {
  closeSessionInput,
  createSessionInput,
  overrideRosterStatusInput,
} from '@/lib/contracts/sessions';
import { actionResult } from '@/server/actions/result';
import { goRequest } from '@/server/dal/go-client';
import {
  mapGoRosterItem,
  mapGoSession,
  type RawGoRosterItem,
  type RawGoSession,
} from '@/server/dal/go-mappers';

function revalidateSessionPaths(sessionId?: number) {
  revalidatePath('/sessions');
  revalidatePath('/dashboard');
  if (sessionId) revalidatePath(`/sessions/${sessionId}`);
}

export async function startSessionAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = createSessionInput.parse(payload);
    const started = await goRequest<RawGoSession>('/sessions', {
      method: 'POST',
      body: parsed,
    });
    const mapped = mapGoSession(started);
    revalidateSessionPaths(mapped.id);
    return mapped;
  });
}

export async function rotateCodeAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = closeSessionInput.parse(payload);
    const rotated = await goRequest<RawGoSession>(
      `/sessions/${parsed.classId}/rotate`,
      { method: 'POST' },
    );
    const mapped = mapGoSession(rotated);
    revalidateSessionPaths(mapped.id);
    return mapped;
  });
}

export async function closeSessionAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = closeSessionInput.parse(payload);
    const closed = await goRequest<RawGoSession>(
      `/sessions/${parsed.classId}/close`,
      { method: 'POST' },
    );
    const mapped = mapGoSession(closed);
    revalidateSessionPaths(mapped.id);
    return mapped;
  });
}

export async function overrideRosterStatusAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = overrideRosterStatusInput.parse(payload);
    const updated = await goRequest<RawGoRosterItem>(
      `/attendance/sessions/${parsed.sessionId}/roster/${encodeURIComponent(parsed.studentId)}`,
      {
        method: 'PATCH',
        body: { status: parsed.status },
      },
    );
    revalidateSessionPaths(parsed.sessionId);
    return mapGoRosterItem(updated);
  });
}
