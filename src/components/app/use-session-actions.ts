'use client';

import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { submitCheckInAction } from '@/features/attendance-qr/actions/attendance-actions';
import {
  closeSessionAction,
  overrideRosterStatusAction,
  rotateCodeAction,
  startSessionAction,
} from '@/features/teacher-sessions/actions/session-actions';
import type {
  AttendanceChannel,
  AttendanceStatus,
  CheckInReceipt,
  LiveSessionState,
  PastSessionRecord,
  RosterAttendee,
  StartSessionConfig,
  WorkspaceBootstrap,
} from '@/lib/types/attender';
import {
  fetchLiveSnapshot,
  patchPastRoster,
  patchRosterRows,
} from './session-poll-helpers';

export interface SessionOverlay {
  ref: WorkspaceBootstrap;
  session?: LiveSessionState;
  roster?: RosterAttendee[];
  pastSessions?: PastSessionRecord[];
  receipts?: CheckInReceipt[];
}

export interface SessionActionCtx {
  initialData: WorkspaceBootstrap;
  session: LiveSessionState;
  patchOverlay: (
    updater: (curr: SessionOverlay) => Partial<SessionOverlay>,
  ) => void;
  onActionError: (msg: string | null) => void;
}

function useSessionLifecycle(ctx: SessionActionCtx) {
  const router = useRouter();
  const { session, patchOverlay, onActionError } = ctx;

  async function startSession(input: number | StartSessionConfig) {
    onActionError(null);
    const payload = typeof input === 'number' ? { classId: input } : input;
    const res = await startSessionAction(payload);
    if (res.error || !res.data) {
      const msg = res.error?.message ?? 'Could not start live session.';
      onActionError(msg);
      toast.error(msg);
      return null;
    }
    const snap = await fetchLiveSnapshot(res.data.id);
    patchOverlay(() =>
      snap
        ? { session: snap.session, roster: snap.roster }
        : { session: res.data },
    );
    toast.success(`Live session opened for ${res.data.className}.`);
    router.refresh();
    return res.data;
  }

  async function rotateCode() {
    if (!session.isActive) return;
    const res = await rotateCodeAction({ classId: session.classId });
    if (res.error || !res.data) {
      const msg = res.error?.message ?? 'Could not rotate code.';
      toast.error(msg);
      return onActionError(msg);
    }
    patchOverlay(() => ({ session: res.data }));
    toast.success('Verification code rotated.');
  }

  async function closeSession() {
    if (!session.isActive) return;
    const res = await closeSessionAction({ classId: session.classId });
    if (res.error || !res.data) {
      const msg = res.error?.message ?? 'Could not close session.';
      toast.error(msg);
      return onActionError(msg);
    }
    patchOverlay(() => ({ session: res.data }));
    toast.success('Live session closed.');
    router.refresh();
  }

  return { startSession, rotateCode, closeSession };
}

function patchOverrideOverlay(
  curr: SessionOverlay,
  initialData: WorkspaceBootstrap,
  params: {
    targetId: number;
    activeSessionId: number;
    attendeeId: string;
    status: AttendanceStatus;
    updated: RosterAttendee | undefined;
  },
): Partial<SessionOverlay> {
  const { targetId, activeSessionId, attendeeId, status, updated } = params;
  return {
    roster:
      targetId === activeSessionId
        ? patchRosterRows(
            curr.roster ?? initialData.activeRoster,
            attendeeId,
            status,
            updated,
          )
        : curr.roster,
    pastSessions: patchPastRoster(
      curr.pastSessions ?? initialData.pastSessions,
      { sessionId: targetId, attendeeId, status, updated },
    ),
  };
}

function useSessionAttendance(ctx: SessionActionCtx) {
  const router = useRouter();
  const { initialData, session, patchOverlay, onActionError } = ctx;

  async function overrideStatus(
    id: string,
    status: AttendanceStatus,
    sessionId?: number,
  ) {
    const targetId = sessionId ?? session.id;
    const res = await overrideRosterStatusAction({
      sessionId: targetId,
      studentId: id,
      status,
    });
    if (res.error) {
      toast.error(res.error.message);
      return onActionError(res.error.message);
    }
    patchOverlay((curr) =>
      patchOverrideOverlay(curr, initialData, {
        targetId,
        activeSessionId: session.id,
        attendeeId: id,
        status,
        updated: res.data,
      }),
    );
    toast.success(`Attendance marked ${status}.`);
    router.refresh();
  }

  async function recordCheckIn(
    code: string,
    channel: AttendanceChannel = 'code',
    distanceMeters = 14,
  ) {
    const res = await submitCheckInAction({ code, channel, distanceMeters });
    if (res.error || !res.data) {
      const msg = res.error?.message ?? 'Check-in rejected.';
      toast.error(msg);
      return {
        ok: false as const,
        message: msg,
      };
    }
    patchOverlay((curr) => ({
      receipts: [res.data, ...(curr.receipts ?? initialData.receipts)],
    }));
    const msg = `Marked ${res.data.status} for ${res.data.className} (${res.data.room}).`;
    toast.success(msg);
    router.refresh();
    return {
      ok: true as const,
      message: msg,
      receipt: res.data,
    };
  }

  return { overrideStatus, recordCheckIn };
}

export function useSessionActions(ctx: SessionActionCtx) {
  return {
    ...useSessionLifecycle(ctx),
    ...useSessionAttendance(ctx),
  };
}
