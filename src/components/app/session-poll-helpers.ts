import type {
  AttendanceStatus,
  LiveSessionState,
  PastSessionRecord,
  RosterAttendee,
} from '@/lib/types/attender';

export interface LiveSessionSnapshot {
  session: LiveSessionState;
  roster: RosterAttendee[];
  past: PastSessionRecord | null;
}

export async function fetchLiveSnapshot(
  sessionId: number,
): Promise<LiveSessionSnapshot | null> {
  if (!sessionId || sessionId <= 0) return null;
  try {
    const res = await fetch(`/api/v1/sessions/${sessionId}/live`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return (await res.json()) as LiveSessionSnapshot;
  } catch {
    return null;
  }
}

export function patchRosterRows(
  rows: RosterAttendee[],
  attendeeId: string,
  status: AttendanceStatus,
  updated?: RosterAttendee,
): RosterAttendee[] {
  return rows.map((row) => {
    if (row.id !== attendeeId) return row;
    if (updated) return updated;
    return {
      ...row,
      status,
      channel: 'override' as const,
      checkedInAt: status === 'absent' ? null : (row.checkedInAt ?? 'Override'),
    };
  });
}

export interface PastRosterPatch {
  sessionId: number;
  attendeeId: string;
  status: AttendanceStatus;
  updated?: RosterAttendee;
}

export function patchPastRoster(
  pastSessions: PastSessionRecord[],
  patch: PastRosterPatch,
): PastSessionRecord[] {
  return pastSessions.map((item) =>
    item.id === patch.sessionId
      ? {
          ...item,
          roster: patchRosterRows(
            item.roster,
            patch.attendeeId,
            patch.status,
            patch.updated,
          ),
        }
      : item,
  );
}
