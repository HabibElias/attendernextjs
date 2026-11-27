'use client';

import { useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  CheckStroke,
  ClipboardStroke,
  HandStopStroke,
  RefreshCircle1ClockwiseStroke,
} from '@lineiconshq/free-icons';
import type { LiveSessionState } from '@/lib/mock/app-data';
import { ProjectorDialog } from './session-projector-dialog';

function CodeActionButtons({
  copied,
  onCopy,
  onRotate,
}: {
  copied: boolean;
  onCopy: () => void;
  onRotate: () => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? 'Code copied' : 'Copy check-in code'}
        className="button button-secondary min-h-[44px] px-3 py-2 text-[12.5px]"
      >
        <Lineicons icon={copied ? CheckStroke : ClipboardStroke} size={15} />
        <span>{copied ? 'Copied' : 'Copy'}</span>
      </button>
      <button
        type="button"
        onClick={onRotate}
        aria-label="Rotate check-in code now"
        title="Rotate code now"
        className="icon-button w-11 h-11"
      >
        <Lineicons icon={RefreshCircle1ClockwiseStroke} size={16} />
      </button>
    </div>
  );
}

export function SessionCodeBox({
  session,
  copied,
  onCopy,
  onRotate,
}: {
  session: LiveSessionState;
  copied: boolean;
  onCopy: () => void;
  onRotate: () => void;
}) {
  const autoRotate = session.rotationSeconds > 0;
  const pct = autoRotate
    ? Math.max(
        4,
        Math.min(
          100,
          Math.round(
            (session.secondsRemaining / session.rotationSeconds) * 100,
          ),
        ),
      )
    : 100;

  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4 space-y-3">
      <div className="flex items-center justify-between gap-2 text-[11.5px] font-heading font-semibold text-[var(--muted)] uppercase tracking-wider">
        <span>Live Check-In Code</span>
        <span className="tabular-nums text-[var(--primary)]">
          {autoRotate
            ? `Rotates in ${session.secondsRemaining}s`
            : 'Manual rotation'}
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-heading text-[28px] sm:text-[38px] font-bold tracking-[0.16em] sm:tracking-[0.2em] text-[var(--ink)] tabular-nums">
          {session.code}
        </p>
        <CodeActionButtons
          copied={copied}
          onCopy={onCopy}
          onRotate={onRotate}
        />
      </div>
      {autoRotate ? (
        <div
          aria-hidden="true"
          className="h-1.5 w-full rounded-full bg-[var(--line)] overflow-hidden"
        >
          <div
            className="h-full rounded-full bg-[var(--primary)] transition-[width] duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      ) : null}
    </div>
  );
}

function EndSessionDialog({
  session,
  onConfirmEnd,
}: {
  session: LiveSessionState;
  onConfirmEnd: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="button button-danger min-h-[44px] px-4 py-2 text-[13px] w-full sm:w-auto whitespace-nowrap">
        <Lineicons icon={HandStopStroke} size={15} />
        <span>End Session</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[95] bg-black/55 backdrop-blur-xs" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-[100] w-[min(420px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 space-y-4 shadow-2xl">
          <Dialog.Title className="font-heading text-[18px] font-semibold text-[var(--ink)]">
            End live check-in session?
          </Dialog.Title>
          <Dialog.Description className="text-[13.5px] text-[var(--muted)] leading-relaxed">
            Closing <strong>{session.className}</strong> ({session.room})
            immediately invalidates code{' '}
            <strong className="tabular-nums text-[var(--ink)]">
              {session.code}
            </strong>
            . Any unchecked students remain pending in the final session record.
          </Dialog.Description>
          <div className="pt-2 border-t border-[var(--line)] flex flex-wrap justify-end gap-2">
            <Dialog.Close className="button button-secondary min-h-[44px] px-4 py-2 text-[13px]">
              Keep Session Open
            </Dialog.Close>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onConfirmEnd();
              }}
              className="button button-danger min-h-[44px] px-4 py-2 text-[13px]"
            >
              End Session Now
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function SessionFooterActions({
  session,
  onConfirmEnd,
}: {
  session: LiveSessionState;
  onConfirmEnd: () => void;
}) {
  return (
    <div className="mt-auto pt-3 border-t border-[var(--line)] grid grid-cols-2 sm:flex sm:items-center justify-between gap-2.5">
      <ProjectorDialog session={session} className="w-full sm:w-auto" />
      <EndSessionDialog session={session} onConfirmEnd={onConfirmEnd} />
    </div>
  );
}
