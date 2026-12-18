'use client';

import { useForm } from '@tanstack/react-form';
import { useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { PlusStroke, XmarkCircleStroke } from '@lineiconshq/free-icons';
import type { NewRequestInput } from '@/components/app/app-preview-context';
import type { WorkspaceMutationOutcome } from '@/components/app/preview-collections';
import { createExcuseRequestInput } from '@/lib/contracts/requests';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import type {
  ClassroomItem,
  ExcuseCategory,
  ExcuseRequestItem,
} from '@/lib/types/attender';
import { ExcuseFields } from './excuse-request-fields';
import { submitForm } from '@/lib/forms/submit-form';

function DialogHeader() {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <Dialog.Title className="font-heading text-[18px] font-semibold text-[var(--ink)]">
          Submit Excuse Request
        </Dialog.Title>
        <Dialog.Description className="text-[13px] text-[var(--muted)] mt-1">
          Validated against shared contract rules before instructor review.
        </Dialog.Description>
      </div>
      <Dialog.Close
        aria-label="Close modal"
        className="w-11 h-11 rounded-lg inline-flex items-center justify-center text-[var(--muted)] hover:bg-[var(--paper)] hover:text-[var(--ink)]"
      >
        <Lineicons icon={XmarkCircleStroke} size={18} />
      </Dialog.Close>
    </div>
  );
}

function ExcuseDialogActions({ submitting }: { submitting: boolean }) {
  return (
    <div className="flex justify-end gap-2.5 pt-2">
      <Dialog.Close className="button button-secondary min-h-[44px] px-4 py-2 text-[13.5px]">
        Cancel
      </Dialog.Close>
      <button
        type="submit"
        disabled={submitting}
        className="button button-primary min-h-[44px] px-4 py-2 text-[13.5px]"
      >
        {submitting ? 'Submitting…' : 'Submit Request'}
      </button>
    </div>
  );
}

function RequestFormBody(props: {
  classes: ClassroomItem[];
  onSubmitReq: (
    input: NewRequestInput,
  ) => Promise<WorkspaceMutationOutcome<ExcuseRequestItem>>;
  onDone: () => void;
}) {
  const { classes, onSubmitReq, onDone } = props;
  const form = useForm({
    defaultValues: {
      classId: classes[0]?.id ?? 1,
      sessionDate: new Date().toISOString().slice(0, 10),
      category: 'medical' as ExcuseCategory,
      reason: '',
    },
    validators: {
      onSubmit: zodFormValidator<NewRequestInput>(createExcuseRequestInput),
    },
    onSubmit: async ({ value }) => {
      const res = await onSubmitReq(value);
      if (res.ok) onDone();
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void submitForm(form);
      }}
      className="mt-5 space-y-4"
    >
      <form.Subscribe
        selector={(s) => ({
          values: s.values,
          errors: {
            sessionDate: s.fieldMeta.sessionDate?.errors ?? [],
            reason: s.fieldMeta.reason?.errors ?? [],
          },
          submitted: s.submissionAttempts > 0,
          submitting: s.isSubmitting,
        })}
      >
        {({ values, errors, submitted, submitting }) => (
          <>
            <ExcuseFields
              classes={classes}
              values={values}
              errors={errors}
              submitted={submitted}
              onPatch={(k, v) => form.setFieldValue(k, v as never)}
            />
            <ExcuseDialogActions submitting={submitting} />
          </>
        )}
      </form.Subscribe>
    </form>
  );
}

export function ExcuseRequestDialog({
  classes,
  onSubmit,
}: {
  classes: ClassroomItem[];
  onSubmit: (
    input: NewRequestInput,
  ) => Promise<WorkspaceMutationOutcome<ExcuseRequestItem>>;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="button button-primary min-h-[44px] px-4 py-2 text-[13.5px]">
        <Lineicons icon={PlusStroke} size={15} />
        <span>New Request</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[95] bg-black/50 backdrop-blur-xs" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-[100] w-[min(460px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-2xl">
          <DialogHeader />
          <RequestFormBody
            key={open ? 'open' : 'closed'}
            classes={classes}
            onSubmitReq={onSubmit}
            onDone={() => setOpen(false)}
          />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
