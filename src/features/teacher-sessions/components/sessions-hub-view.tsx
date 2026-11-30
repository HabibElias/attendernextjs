'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { MapPin5Stroke, PlayStroke } from '@lineiconshq/free-icons';
import { useAppPreview } from '@/components/app/app-preview-context';
import { StatusBadge } from '@/components/ui/status-badge';
import type { LiveSessionState } from '@/lib/mock/app-data';
import type { PastSessionRecord } from '@/lib/mock/session-history';
import { ProjectorDialog } from './session-projector-dialog';
import { SessionsAnalyticsPanel } from './sessions-analytics';

function ActiveSessionBanner({
  courseCode,
  session,
}: {
  courseCode: string;
  session: LiveSessionState;
}) {
  return (
    <section className="app-card p-5 border-[var(--primary)]/40 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-[var(--line)] bg-[var(--paper)] text-[var(--primary)] px-2 py-0.5 text-[11.5px] font-heading font-semibold">
            {courseCode}
          </span>
          {session.enforceGeofence ? (
            <span className="inline-flex items-center gap-1 rounded-md border border-[var(--line)] bg-[var(--paper)] px-2 py-0.5 text-[11px] font-heading font-semibold text-[var(--ink)]">
              <Lineicons icon={MapPin5Stroke} size={11} />
              <span>{session.geofenceRadiusMeters}m Geofence</span>
            </span>
          ) : null}
        </div>
        <StatusBadge kind="live" />
      </div>
      <div>
        <h2 className="font-heading text-[19px] font-semibold text-[var(--ink)]">
          {session.className}
        </h2>
        <p className="text-[13px] text-[var(--muted)] tabular-nums mt-0.5">
          {session.room} · Code {session.code} · Started {session.startedAt} ·{' '}
          {session.rotationSeconds > 0
            ? `Rotates in ${session.secondsRemaining}s`
            : 'Manual rotation'}
        </p>
      </div>
      <div className="mt-auto pt-3 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2">
        <Link
          href={`/sessions/${session.id}`}
          className="inline-flex items-center min-h-[44px] px-3 py-2 rounded-[var(--radius-sm)] text-[13px] font-heading font-semibold text-[var(--primary)] hover:bg-[var(--primary-subtle)] transition-colors"
        >
          View Session
        </Link>
        <ProjectorDialog session={session} />
      </div>
    </section>
  );
}

function PastSessionCard({
  record,
  onRerun,
}: {
  record: PastSessionRecord;
  onRerun: () => void;
}) {
  const checkedIn = record.roster.filter(
    (r) => r.status === 'present' || r.status === 'late',
  ).length;
  const total = Math.max(1, record.roster.length);
  const pct = Math.round((checkedIn / total) * 100);

  return (
    <article className="app-card p-5 flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-md border border-[var(--line)] bg-[var(--paper)] text-[var(--primary)] px-2 py-0.5 text-[11.5px] font-heading font-semibold">
          {record.courseCode}
        </span>
        <span className="rounded-full bg-[var(--success-subtle)] text-[var(--success-ink)] px-2.5 py-0.5 text-[11px] font-heading font-semibold">
          Completed · {pct}%
        </span>
      </div>
      <h3 className="font-heading text-[17px] font-semibold text-[var(--ink)] leading-snug">
        {record.className}
      </h3>
      <div className="space-y-1 text-[13px] text-[var(--muted)] tabular-nums">
        <p>
          {record.dateLabel} · {record.timeRange} · {record.room}
        </p>
        <p>
          {checkedIn}/{record.roster.length} checked in ·{' '}
          {record.enforceGeofence
            ? `Geofence ${record.geofenceRadiusMeters}m`
            : 'No geofence'}
        </p>
      </div>
      <div className="mt-auto pt-3 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2">
        <Link
          href={`/sessions/${record.id}`}
          className="inline-flex items-center min-h-[44px] px-3 py-2 rounded-[var(--radius-sm)] text-[13px] font-heading font-semibold text-[var(--primary)] hover:bg-[var(--primary-subtle)] transition-colors"
        >
          View Session
        </Link>
        <button
          type="button"
          onClick={onRerun}
          className="button button-secondary min-h-[44px] px-3.5 py-2 text-[12.5px]"
        >
          <Lineicons icon={PlayStroke} size={13} />
          <span>Run Again</span>
        </button>
      </div>
    </article>
  );
}

export function SessionsHubView() {
  const router = useRouter();
  const { classes, session, pastSessions, startSession } = useAppPreview();
  const activeCode =
    classes.find((c) => c.id === session.classId)?.code ?? 'LIVE';

  return (
    <div className="space-y-6">
      {session.isActive ? (
        <ActiveSessionBanner courseCode={activeCode} session={session} />
      ) : null}

      <SessionsAnalyticsPanel session={session} pastSessions={pastSessions} />

      <section className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-heading text-[15px] font-semibold text-[var(--ink)] sm:text-[17px]">
            Completed Sessions History ({pastSessions.length})
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pastSessions.map((record) => (
            <PastSessionCard
              key={record.id}
              record={record}
              onRerun={async () => {
                const created = await startSession({
                  classId: record.classId,
                  rotationSeconds: record.rotationSeconds,
                  lateAfterMinutes: record.lateAfterMinutes,
                  enforceGeofence: record.enforceGeofence,
                  geofenceRadiusMeters: record.geofenceRadiusMeters,
                });
                if (created) router.push(`/sessions/${created.id}`);
              }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
