'use client';

import { useEffect } from 'react';
import type { LiveSessionState, RosterAttendee } from '@/lib/types/attender';
import { fetchLiveSnapshot } from './session-poll-helpers';

export function useSessionPolling(
  session: LiveSessionState,
  handlers: {
    onTick: () => void;
    onSnapshot: (snap: {
      session: LiveSessionState;
      roster: RosterAttendee[];
    }) => void;
    onClosed: () => void;
  },
) {
  const { onTick, onSnapshot, onClosed } = handlers;

  useEffect(() => {
    if (!session.isActive || session.id <= 0) return;

    const countdownId = window.setInterval(onTick, 1000);
    const pollId = window.setInterval(async () => {
      const snap = await fetchLiveSnapshot(session.id);
      if (!snap) return;
      onSnapshot({ session: snap.session, roster: snap.roster });
      if (!snap.session.isActive) onClosed();
    }, 4000);

    return () => {
      window.clearInterval(countdownId);
      window.clearInterval(pollId);
    };
  }, [session.isActive, session.id, onTick, onSnapshot, onClosed]);
}
