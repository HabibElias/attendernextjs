'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  PlayStroke,
  PlusStroke,
  XmarkCircleStroke,
} from '@lineiconshq/free-icons';
import { useAppPreview } from '@/components/app/app-preview-context';
import {
  CreateSessionFields,
  type SessionDraftState,
} from './session-launch-form';

function CreateDialogHeader() {
  return (
    <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[var(--line)]">
      <div>
        <Dialog.Title className="font-heading text-[19px] font-semibold text-[var(--ink)]">
          Configure Live Check-In Session
        </Dialog.Title>
        <p className="text-[13px] text-[var(--muted)] mt-0.5">
          Set code rotation, late cutoff, and room proximity geofence.
        </p>
      </div>
      <Dialog.Close
        aria-label="Close session form"
        className="w-11 h-11 rounded-lg inline-flex items-center justify-center text-[var(--muted)] hover:bg-[var(--paper)] shrink-0"
      >
        <Lineicons icon={XmarkCircleStroke} size={18} />
      </Dialog.Close>
    </div>
  );
}

export function CreateSessionDialog({
  label = 'Create Live Session',
}: {
  label?: string;
}) {
  const router = useRouter();
  const { classes, session, startSession } = useAppPreview();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<SessionDraftState>({
    classId: session.classId,
    rotationSeconds: 60,
    lateAfterMinutes: 10,
    enforceGeofence: true,
    geofenceRadiusMeters: 50,
  });

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="button button-primary min-h-[44px] px-4 py-2 text-[13.5px] shrink-0">
        <Lineicons icon={PlusStroke} size={15} />
        <span>{label}</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[95] bg-black/55 backdrop-blur-xs" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-[100] w-[min(600px,calc(100vw-24px))] max-h-[90dvh] overflow-y-auto -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 shadow-2xl">
          <CreateDialogHeader />
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const created = startSession(draft);
              setOpen(false);
              router.push(`/sessions/${created.id}`);
            }}
            className="pt-4 space-y-5"
          >
            <CreateSessionFields
              classes={classes}
              draft={draft}
              onPatch={(patch) => setDraft((prev) => ({ ...prev, ...patch }))}
            />
            <div className="pt-3 border-t border-[var(--line)] flex flex-wrap justify-end gap-2">
              <Dialog.Close className="button button-secondary min-h-[44px] px-4 py-2 text-[13px]">
                Cancel
              </Dialog.Close>
              <button
                type="submit"
                className="button button-primary min-h-[44px] px-5 py-2 text-[13.5px]"
              >
                <Lineicons icon={PlayStroke} size={15} />
                <span>Launch Session</span>
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
