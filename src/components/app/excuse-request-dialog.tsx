'use client';

import { useState, type FormEvent } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { PlusStroke, XmarkCircleStroke } from '@lineiconshq/free-icons';
import type { NewRequestInput } from '@/components/app/app-preview-context';
import { RequestFormSelect } from '@/components/app/request-form-select';
import { Input } from '@/components/ui/input';
import {
  createExcuseRequestInput,
  excuseCategory,
} from '@/lib/contracts/requests';
import type { ExcuseCategory } from '@/lib/mock/analytics-data';
import type { ClassroomItem } from '@/lib/mock/app-data';

const CATEGORIES = excuseCategory.options.map((c) => ({
  value: c,
  label: c.charAt(0).toUpperCase() + c.slice(1),
}));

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

function RequestFormActions() {
  return (
    <div className="flex justify-end gap-2.5 pt-2">
      <Dialog.Close className="button button-secondary min-h-[44px] px-4 py-2 text-[13.5px]">
        Cancel
      </Dialog.Close>
      <button
        type="submit"
        className="button button-primary min-h-[44px] px-4 py-2 text-[13.5px]"
      >
        Submit Request
      </button>
    </div>
  );
}

function ReasonTextarea({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="field-label">Reason</span>
      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Explain the medical or academic conflict..."
        className="field-input py-2.5 resize-none"
        required
      />
    </label>
  );
}

function RequestFormBody({
  classes,
  form,
  error,
  onPatch,
  onSubmit,
}: {
  classes: ClassroomItem[];
  form: NewRequestInput;
  error: string | null;
  onPatch: (patch: Partial<NewRequestInput>) => void;
  onSubmit: (e: FormEvent) => void;
}) {
  const courseOpts = classes.map((c) => ({
    value: String(c.id),
    label: `${c.code} · ${c.name}`,
  }));

  return (
    <form onSubmit={onSubmit} className="mt-5 space-y-4">
      {error ? (
        <p className="rounded-lg bg-[var(--danger-subtle)] text-[var(--danger-ink)] px-3 py-2 text-[13px] font-medium">
          {error}
        </p>
      ) : null}
      <RequestFormSelect
        label="Course"
        value={String(form.classId)}
        options={courseOpts}
        onChange={(v) => onPatch({ classId: Number(v) })}
      />
      <div className="grid grid-cols-2 gap-3">
        <label className="block space-y-1.5">
          <span className="field-label">Session Date</span>
          <Input
            type="date"
            value={form.sessionDate}
            onChange={(e) => onPatch({ sessionDate: e.target.value })}
          />
        </label>
        <RequestFormSelect
          label="Category"
          value={form.category}
          options={CATEGORIES}
          onChange={(v) => onPatch({ category: v as ExcuseCategory })}
        />
      </div>
      <ReasonTextarea
        value={form.reason}
        onChange={(reason) => onPatch({ reason })}
      />
      <RequestFormActions />
    </form>
  );
}

export function ExcuseRequestDialog({
  classes,
  onSubmit,
}: {
  classes: ClassroomItem[];
  onSubmit: (input: NewRequestInput) => void;
}) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<NewRequestInput>({
    classId: classes[0]?.id ?? 1,
    sessionDate: '2026-11-26',
    category: 'medical',
    reason: '',
  });
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = createExcuseRequestInput.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Invalid request details.');
      return;
    }
    onSubmit(parsed.data);
    setForm((prev) => ({ ...prev, reason: '' }));
    setError(null);
    setOpen(false);
  }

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
            classes={classes}
            form={form}
            error={error}
            onPatch={(patch) => setForm((prev) => ({ ...prev, ...patch }))}
            onSubmit={handleSubmit}
          />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
