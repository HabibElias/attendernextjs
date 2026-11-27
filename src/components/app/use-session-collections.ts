'use client';

import { useEffect, useState } from 'react';
import {
  INITIAL_RECEIPTS,
  INITIAL_ROSTER,
  INITIAL_SESSION,
  type AttendanceChannel,
  type AttendanceStatus,
  type ClassroomItem,
  type LiveSessionState,
  type StartSessionConfig,
} from '@/lib/mock/app-data';
import {
  INITIAL_PAST_SESSIONS,
  patchPastSessionAttendee,
  snapshotClosedSession,
} from '@/lib/mock/session-history';
import { INITIAL_DIRECTORY } from '@/lib/mock/analytics-data';
import {
  applyAttendeePatch,
  buildCourseRoster,
  buildStartedSession,
  createCheckInEntry,
  makeSixDigitCode,
  upsertStudentRosterEntry,
  validateMockCheckIn,
} from './preview-state-helpers';

function useSessionTimer(
  isActive: boolean,
  rotationSeconds: number,
  onTick: (updater: (prev: LiveSessionState) => LiveSessionState) => void,
) {
  useEffect(() => {
    if (!isActive || rotationSeconds <= 0) return undefined;
    const timer = window.setInterval(() => {
      onTick((prev) => {
        if (!prev.isActive || prev.rotationSeconds <= 0) return prev;
        if (prev.secondsRemaining <= 1) {
          return {
            ...prev,
            code: makeSixDigitCode(),
            secondsRemaining: prev.rotationSeconds,
          };
        }
        return { ...prev, secondsRemaining: prev.secondsRemaining - 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isActive, rotationSeconds, onTick]);
}

export function useSessionCollections(classes: ClassroomItem[]) {
  const [session, setSession] = useState(INITIAL_SESSION);
  const [pastSessions, setPastSessions] = useState(INITIAL_PAST_SESSIONS);
  const [roster, setRoster] = useState(INITIAL_ROSTER);
  const [receipts, setReceipts] = useState(INITIAL_RECEIPTS);

  useSessionTimer(session.isActive, session.rotationSeconds, setSession);

  function recordCheckIn(
    code: string,
    channel: AttendanceChannel = 'code',
    distanceMeters = 14,
  ) {
    const check = validateMockCheckIn(code, session, receipts, distanceMeters);
    if (!check.ok) return { ok: false, message: check.message };
    setReceipts((prev) => [
      createCheckInEntry(session, check.clean, channel),
      ...prev,
    ]);
    setRoster((prev) => upsertStudentRosterEntry(prev, channel));
    return { ok: true, message: check.message };
  }

  function startSession(input: number | StartSessionConfig) {
    const next = buildStartedSession(classes, input);
    const picked = classes.find((c) => c.id === next.classId) ?? classes[0];
    setSession(next);
    setRoster(buildCourseRoster(picked, INITIAL_DIRECTORY));
    return next;
  }

  function closeSession() {
    const code = classes.find((c) => c.id === session.classId)?.code ?? 'CLASS';
    const snap = snapshotClosedSession(session, code, roster);
    setPastSessions((p) => [snap, ...p.filter((item) => item.id !== snap.id)]);
    setSession((p) => ({ ...p, isActive: false, secondsRemaining: 0 }));
  }

  return {
    session,
    pastSessions,
    startSession,
    closeSession,
    rotateCode: () =>
      setSession((p) => ({
        ...p,
        code: makeSixDigitCode(),
        secondsRemaining: p.rotationSeconds,
      })),
    roster,
    updateAttendeeStatus: (id: string, s: AttendanceStatus) =>
      setRoster((p) => applyAttendeePatch(p, id, s)),
    updatePastAttendeeStatus: (sid: number, aid: string, s: AttendanceStatus) =>
      setPastSessions((p) => patchPastSessionAttendee(p, sid, aid, s)),
    receipts,
    recordCheckIn,
    hydrateSession: (next: LiveSessionState) => setSession(next),
  };
}
