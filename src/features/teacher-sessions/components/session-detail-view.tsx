'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  ArrowLeftStroke,
  MapPin5Stroke,
  PlayStroke,
} from '@lineiconshq/free-icons';
import { useAppPreview } from '@/components/app/app-preview-context';
import { FiveStateFrame } from '@/components/app/five-state-frame';
import { SessionDetailSkeleton } from '@/components/app/workflow-skeletons';
import { SegmentedProgressTrack } from '@/components/ui/charts/segmented-progress-track';
import type { PastSessionRecord } from '@/lib/mock/session-history';
import { SessionRosterPanel } from './session-roster-panel';
import { SessionStageCard } from './session-stage-card';

function MissingSessionNotice() {
  return (
    <div className="flex-1 flex items-center justify-center py-6">
      <div className="app-card p-8 text-center space-y-3 w-full max-w-[520px]">
        <h1 className="font-heading text-[20px] font-semibold text-[var(--ink)]">
          Session not found
        </h1>
        <p className="text-[14px] text-[var(--muted)]">
          This session record does not match any active or archived roll call.
        </p>
        <div className="pt-2 flex justify-center">
          <Link
            href="/sessions"
            className="button button-primary min-h-[44px] px-4 py-2 text-[13px]"
          >
            Back to Sessions
          </Link>
        </div>
      </div>
    </div>
  );
}

function CompletedBadgesBar({ record }: { record: PastSessionRecord }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-md border border-[var(--line)] bg-[var(--paper)] text-[var(--primary)] px-2 py-0.5 text-[11.5px] font-heading font-semibold">
          {record.courseCode}
        </span>
        {record.enforceGeofence ? (
          <span className="inline-flex items-center gap-1 rounded-md border border-[var(--line)] bg-[var(--paper)] px-2 py-0.5 text-[11px] font-heading font-semibold text-[var(--ink)]">
            <Lineicons icon={MapPin5Stroke} size={11} />
            <span>Geofence {record.geofenceRadiusMeters}m</span>
          </span>
        ) : null}
      </div>
      <span className="rounded-full bg-[var(--success-subtle)] text-[var(--success-ink)] px-2.5 py-0.5 text-[11px] font-heading font-semibold">
        Completed
      </span>
    </div>
  );
}

function CompletedSessionHero({
  record,
  onRerun,
}: {
  record: PastSessionRecord;
  onRerun: () => void;
}) {
  const checked = record.roster.filter(
    (r) => r.status === 'present' || r.status === 'late',
  ).length;
  const pct =
    record.roster.length > 0
      ? Math.round((checked / record.roster.length) * 100)
      : 0;

  return (
    <section className="app-card p-5 sm:p-6 flex flex-col gap-3.5">
      <CompletedBadgesBar record={record} />
      <div>
        <h1 className="font-heading text-[24px] sm:text-[28px] font-bold tracking-tight text-[var(--ink)]">
          {record.className}
        </h1>
        <p className="text-[13.5px] text-[var(--muted)] tabular-nums mt-0.5">
          {record.dateLabel} · {record.timeRange} · {record.room}
        </p>
      </div>
      <SegmentedProgressTrack
        label="Final session turnout"
        percent={pct}
        detail={`${checked}/${record.roster.length} checked in`}
      />
      <div className="mt-auto pt-3 border-t border-[var(--line)] flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2">
        <Link
          href="/sessions"
          className="inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-[44px] px-3 py-2 rounded-[var(--radius-sm)] text-[13px] font-heading font-semibold text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--paper)] transition-colors w-full sm:w-auto"
        >
          <Lineicons icon={ArrowLeftStroke} size={14} />
          <span>Back to Sessions</span>
        </Link>
        <button
          type="button"
          onClick={onRerun}
          className="button button-primary min-h-[44px] px-4 py-2 text-[13px] w-full sm:w-auto whitespace-nowrap"
        >
          <Lineicons icon={PlayStroke} size={14} />
          <span>Run Similar Session</span>
        </button>
      </div>
    </section>
  );
}

function SessionDetailBody({ sessionId }: { sessionId: string }) {
  const router = useRouter();
  const {
    session,
    pastSessions,
    roster,
    startSession,
    updateAttendeeStatus,
    updatePastAttendeeStatus,
  } = useAppPreview();

  if (session.isActive && String(session.id) === sessionId) {
    return (
      <div className="space-y-5">
        <SessionStageCard />
        <SessionRosterPanel
          className={session.className}
          isLive
          roster={roster}
          onStatusChange={updateAttendeeStatus}
        />
      </div>
    );
  }

  const past = pastSessions.find((p) => String(p.id) === sessionId);
  if (!past) return <MissingSessionNotice />;

  return (
    <div className="space-y-5">
      <CompletedSessionHero
        record={past}
        onRerun={async () => {
          const created = await startSession({
            classId: past.classId,
            rotationSeconds: past.rotationSeconds,
            lateAfterMinutes: past.lateAfterMinutes,
            enforceGeofence: past.enforceGeofence,
            geofenceRadiusMeters: past.geofenceRadiusMeters,
          });
          if (created) router.push(`/sessions/${created.id}`);
        }}
      />
      <SessionRosterPanel
        className={past.className}
        isLive={false}
        roster={past.roster}
        onStatusChange={(aid, status) =>
          updatePastAttendeeStatus(past.id, aid, status)
        }
      />
    </div>
  );
}

export function SessionDetailView({ sessionId }: { sessionId: string }) {
  const router = useRouter();
  const { role, viewState, setViewState, session } = useAppPreview();
  const isDenied = role === 'student' || viewState === 'permission-denied';
  const isLive = session.isActive && String(session.id) === sessionId;

  return (
    <FiveStateFrame
      state={isDenied ? 'permission-denied' : viewState}
      onReset={() => {
        setViewState('success');
        if (role === 'student') router.push('/dashboard');
      }}
      skeleton={<SessionDetailSkeleton isLive={isLive} />}
      emptyTitle="Session record unavailable"
      emptyBody="Return to the sessions overview or create a live window."
      deniedBody="Live session management is reserved for Instructor accounts. Return to your workspace or sign in with an instructor account."
    >
      <SessionDetailBody sessionId={sessionId} />
    </FiveStateFrame>
  );
}
