'use client';

import { useState } from 'react';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { MapPin5Stroke } from '@lineiconshq/free-icons';
import { useAppPreview } from '@/components/app/app-preview-context';
import { QrCodeMatrix } from '@/components/ui/qr-code-matrix';
import { StatusBadge } from '@/components/ui/status-badge';
import type { LiveSessionState } from '@/lib/mock/app-data';
import { SessionCodeBox, SessionFooterActions } from './session-stage-controls';

function LiveSessionHeader({
  courseCode,
  session,
}: {
  courseCode: string;
  session: LiveSessionState;
}) {
  const cutoff =
    session.lateAfterMinutes > 0
      ? `Late after ${session.lateAfterMinutes}m`
      : 'No late cutoff';

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-[var(--line)] bg-[var(--paper)] text-[var(--primary)] px-2 py-0.5 text-[11.5px] font-heading font-semibold">
            {courseCode}
          </span>
          {session.enforceGeofence ? (
            <span className="inline-flex items-center gap-1 rounded-md border border-[var(--line)] bg-[var(--paper)] px-2 py-0.5 text-[11px] font-heading font-semibold text-[var(--ink)]">
              <Lineicons icon={MapPin5Stroke} size={11} />
              <span>Geofence {session.geofenceRadiusMeters}m</span>
            </span>
          ) : null}
        </div>
        <StatusBadge kind="live" />
      </div>
      <div>
        <h2 className="font-heading text-[20px] font-semibold text-[var(--ink)]">
          {session.className}
        </h2>
        <p className="text-[13px] text-[var(--muted)] tabular-nums mt-0.5">
          {session.room} · Started {session.startedAt} · {cutoff}
        </p>
      </div>
    </div>
  );
}

export function SessionStageCard() {
  const { classes, session, closeSession, rotateCode } = useAppPreview();
  const [copied, setCopied] = useState(false);

  const courseCode =
    classes.find((c) => c.id === session.classId)?.code ?? 'LIVE';

  return (
    <section className="app-card p-4 sm:p-6 border-[var(--primary)]/40 grid grid-cols-1 lg:grid-cols-[268px_1fr] lg:grid-rows-[auto_1fr_auto] gap-3.5 lg:gap-x-6 lg:gap-y-4 items-center">
      <div className="min-w-0 lg:col-start-2 lg:row-start-1">
        <LiveSessionHeader courseCode={courseCode} session={session} />
      </div>
      <div className="w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4 sm:p-5 flex justify-center lg:col-start-1 lg:row-start-1 lg:row-span-3 lg:h-full lg:items-center">
        <QrCodeMatrix
          size={220}
          value={session.code}
          label={`Classroom QR code for ${session.className}`}
        />
      </div>
      <div className="min-w-0 lg:col-start-2 lg:row-start-2">
        <SessionCodeBox
          session={session}
          copied={copied}
          onRotate={rotateCode}
          onCopy={() => {
            navigator.clipboard?.writeText(session.code).catch(() => undefined);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
          }}
        />
      </div>
      <div className="min-w-0 lg:col-start-2 lg:row-start-3">
        <SessionFooterActions session={session} onConfirmEnd={closeSession} />
      </div>
    </section>
  );
}
