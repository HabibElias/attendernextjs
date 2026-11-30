'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';
import type {
  AttendanceStatus,
  LiveSessionState,
  RosterAttendee,
  WorkspaceBootstrap,
} from '@/lib/types/attender';
import { useSessionActions, type SessionOverlay } from './use-session-actions';
import { useSessionPolling } from './use-session-polling';
import { idleSessionState } from './workspace-mappers';

function tickSessionCountdown(prev: LiveSessionState): LiveSessionState {
  if (!prev.isActive || prev.rotationSeconds <= 0) return prev;
  const next = prev.secondsRemaining > 0 ? prev.secondsRemaining - 1 : 0;
  return { ...prev, secondsRemaining: next };
}

function resolveSessionView(
  overlay: SessionOverlay | null,
  initialData: WorkspaceBootstrap,
) {
  const baseSession =
    initialData.activeSession ?? idleSessionState(initialData.classes);
  if (!overlay || overlay.ref !== initialData) {
    return {
      session: baseSession,
      roster: initialData.activeRoster,
      pastSessions: initialData.pastSessions,
      receipts: initialData.receipts,
    };
  }
  return {
    session: overlay.session ?? baseSession,
    roster: overlay.roster ?? initialData.activeRoster,
    pastSessions: overlay.pastSessions ?? initialData.pastSessions,
    receipts: overlay.receipts ?? initialData.receipts,
  };
}

export function useSessionCollections(
  initialData: WorkspaceBootstrap,
  onActionError: (msg: string | null) => void,
) {
  const router = useRouter();
  const [overlay, setOverlay] = useState<SessionOverlay | null>(null);
  const view = resolveSessionView(overlay, initialData);

  const patchOverlay = useCallback(
    (updater: (curr: SessionOverlay) => Partial<SessionOverlay>) => {
      setOverlay((prev) => {
        const base: SessionOverlay =
          prev?.ref === initialData ? prev : { ref: initialData };
        return { ...base, ...updater(base) };
      });
    },
    [initialData],
  );

  const onTick = useCallback(() => {
    patchOverlay((curr) => ({
      session: tickSessionCountdown(curr.session ?? view.session),
    }));
  }, [patchOverlay, view.session]);

  const onSnapshot = useCallback(
    (snap: { session: LiveSessionState; roster: RosterAttendee[] }) => {
      patchOverlay(() => snap);
    },
    [patchOverlay],
  );

  const onClosed = useCallback(() => router.refresh(), [router]);
  useSessionPolling(view.session, { onTick, onSnapshot, onClosed });

  const actions = useSessionActions({
    initialData,
    session: view.session,
    patchOverlay,
    onActionError,
  });

  return {
    ...view,
    ...actions,
    updateAttendeeStatus: (id: string, status: AttendanceStatus) =>
      actions.overrideStatus(id, status),
    updatePastAttendeeStatus: (
      sessionId: number,
      id: string,
      status: AttendanceStatus,
    ) => actions.overrideStatus(id, status, sessionId),
  };
}
