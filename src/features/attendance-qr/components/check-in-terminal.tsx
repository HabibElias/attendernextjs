'use client';

import { useState } from 'react';
import { useAppPreview } from '@/components/app/app-preview-context';
import { StatusBadge } from '@/components/ui/status-badge';
import { CameraScanPanel } from './camera-scan-panel';
import {
  CheckInFeedbackAlert,
  GeofenceMockBanner,
  ReceiptsCard,
  VerificationModeTabs,
} from './check-in-widgets';
import { OtpCodeForm } from './otp-code-form';

interface FeedbackState {
  ok: boolean;
  message: string;
}

function TerminalHeader({
  isActive,
  className,
  room,
}: {
  isActive: boolean;
  className: string;
  room: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 className="font-heading text-[18px] font-semibold text-[var(--ink)]">
          Session Verification
        </h2>
        <p className="text-[13px] text-[var(--muted)] mt-0.5">
          {isActive
            ? `${className} · ${room}`
            : 'No classroom window is currently active.'}
        </p>
      </div>
      <StatusBadge kind={isActive ? 'live' : 'closed'} />
    </div>
  );
}

export function CheckInTerminal() {
  const { session, receipts, recordCheckIn } = useAppPreview();
  const [mode, setMode] = useState<'code' | 'camera'>('camera');
  const [distanceMeters, setDistanceMeters] = useState(14);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-5 items-start">
      <section className="app-card p-5 sm:p-6 space-y-5">
        <TerminalHeader
          isActive={session.isActive}
          className={session.className}
          room={session.room}
        />

        {session.isActive && session.enforceGeofence ? (
          <GeofenceMockBanner
            room={session.room}
            radiusMeters={session.geofenceRadiusMeters}
            distanceMeters={distanceMeters}
            onDistanceChange={setDistanceMeters}
          />
        ) : null}

        <VerificationModeTabs mode={mode} onMode={setMode} />

        {mode === 'code' ? (
          <OtpCodeForm
            activeSessionCode={session.code}
            isSessionActive={session.isActive}
            onSubmitCode={async (code) => {
              setFeedback(await recordCheckIn(code, 'code', distanceMeters));
            }}
            onValidationError={(msg) =>
              setFeedback({ ok: false, message: msg })
            }
          />
        ) : (
          <CameraScanPanel
            activeCode={session.code}
            isSessionActive={session.isActive}
            onSimulateScan={async (code) => {
              setFeedback(await recordCheckIn(code, 'qr', distanceMeters));
            }}
            onFallbackToCode={() => setMode('code')}
          />
        )}

        {feedback ? (
          <CheckInFeedbackAlert ok={feedback.ok} message={feedback.message} />
        ) : null}
      </section>

      <ReceiptsCard receipts={receipts} />
    </div>
  );
}
