'use client';

import { useForm } from '@tanstack/react-form';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  PlayStroke,
  PlusStroke,
  XmarkCircleStroke,
} from '@lineiconshq/free-icons';
import { z } from 'zod';
import { useAppPreview } from '@/components/app/app-preview-context';
import { FormFieldError } from '@/components/ui/field-error';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import type { ClassroomItem } from '@/lib/types/attender';
import {
  CreateSessionFields,
  type SessionDraftState,
} from './session-launch-form';
import { submitForm } from '@/lib/forms/submit-form';

const sessionDraftSchema = z.object({
  classId: z.number().int().positive('Select a course to launch.'),
  rotationSeconds: z.number().int().min(0).max(300),
  lateAfterMinutes: z.number().int().min(0).max(60),
  enforceGeofence: z.boolean(),
  geofenceRadiusMeters: z.number().int().min(10).max(500),
});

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

function CreateSessionFooter({
  submitting,
  canLaunch,
}: {
  submitting: boolean;
  canLaunch: boolean;
}) {
  return (
    <div className="pt-3 border-t border-[var(--line)] flex flex-wrap justify-end gap-2">
      <Dialog.Close className="button button-secondary min-h-[44px] px-4 py-2 text-[13px]">
        Cancel
      </Dialog.Close>
      <button
        type="submit"
        disabled={submitting || !canLaunch}
        className="button button-primary min-h-[44px] px-5 py-2 text-[13.5px]"
      >
        <Lineicons icon={PlayStroke} size={15} />
        <span>{submitting ? 'Launching…' : 'Launch Session'}</span>
      </button>
    </div>
  );
}

function SessionFormBody({
  classes,
  values,
  classErr,
  submitted,
  submitting,
  onPatch,
}: {
  classes: ClassroomItem[];
  values: SessionDraftState;
  classErr: unknown[];
  submitted: boolean;
  submitting: boolean;
  onPatch: (patch: Partial<SessionDraftState>) => void;
}) {
  return (
    <>
      <CreateSessionFields classes={classes} draft={values} onPatch={onPatch} />
      <FormFieldError errors={classErr} submitted={submitted} />
      <CreateSessionFooter
        submitting={submitting}
        canLaunch={Boolean(values.classId)}
      />
    </>
  );
}

function selectSessionView(s: {
  values: SessionDraftState;
  fieldMeta: Record<string, { errors?: unknown[] } | undefined>;
  submissionAttempts: number;
  isSubmitting: boolean;
}) {
  return {
    values: s.values,
    classErr: s.fieldMeta.classId?.errors ?? [],
    submitted: s.submissionAttempts > 0,
    submitting: s.isSubmitting,
  };
}

function CreateSessionForm({
  classes,
  defaultClassId,
  onStart,
  onLaunched,
}: {
  classes: ClassroomItem[];
  defaultClassId: number;
  onStart: (draft: SessionDraftState) => Promise<{ id: number } | null>;
  onLaunched: (sessionId: number) => void;
}) {
  const form = useForm({
    defaultValues: {
      classId: defaultClassId,
      rotationSeconds: 60,
      lateAfterMinutes: 10,
      enforceGeofence: true,
      geofenceRadiusMeters: 50,
    },
    validators: {
      onSubmit: zodFormValidator<SessionDraftState>(sessionDraftSchema),
    },
    onSubmit: async ({ value }) => {
      const created = await onStart(value);
      if (created) onLaunched(created.id);
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void submitForm(form);
      }}
      className="pt-4 space-y-5"
    >
      <form.Subscribe selector={selectSessionView}>
        {({ values, classErr, submitted, submitting }) => (
          <SessionFormBody
            classes={classes}
            values={values}
            classErr={classErr}
            submitted={submitted}
            submitting={submitting}
            onPatch={(patch) => {
              for (const [k, v] of Object.entries(patch)) {
                form.setFieldValue(k as keyof SessionDraftState, v as never);
              }
            }}
          />
        )}
      </form.Subscribe>
    </form>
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
  const defaultClassId = session.classId || classes[0]?.id || 0;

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
          <CreateSessionForm
            key={open ? 'open' : 'closed'}
            classes={classes}
            defaultClassId={defaultClassId}
            onStart={startSession}
            onLaunched={(id) => {
              setOpen(false);
              router.push(`/sessions/${id}`);
            }}
          />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
