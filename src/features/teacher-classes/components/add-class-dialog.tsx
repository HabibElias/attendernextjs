'use client';

import { useState, type FormEvent } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { PlusStroke, XmarkCircleStroke } from '@lineiconshq/free-icons';
import { createClassInput } from '@/lib/contracts/classes';
import type { ClassroomItem } from '@/lib/mock/app-data';
import { ClassFormBody, type ClassFormState } from './class-form-fields';

const DEFAULT_FORM: ClassFormState = {
  name: '',
  code: 'CS 402',
  room: 'Room 305',
  day: 'Friday',
  start: '10:00',
  end: '11:30',
};

function DialogHeader() {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <Dialog.Title className="font-heading text-[18px] font-semibold text-[var(--ink)]">
          Create New Course
        </Dialog.Title>
        <Dialog.Description className="text-[13px] text-[var(--muted)] mt-1">
          Validated against shared contract rules before adding to roster.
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

function buildCreatedClass(form: ClassFormState, name: string): ClassroomItem {
  return {
    id: Date.now(),
    code: form.code.trim() || 'NEW 101',
    name,
    room: form.room.trim() || 'Room TBA',
    instructor: 'Prof. Eleanor Vance',
    enrolledCount: 24,
    schedules: [
      { id: Date.now(), day: form.day, start: form.start, end: form.end },
    ],
    attendanceRate: 100,
    attendedCount: 0,
    totalSessions: 0,
    lastCheckIn: 'New course',
  };
}

export function AddClassDialog({
  onCreate,
}: {
  onCreate: (item: ClassroomItem) => void;
}) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<ClassFormState>(DEFAULT_FORM);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = createClassInput.safeParse({
      name: form.name.trim(),
      icon: '0xe001',
      schedules: [{ day: form.day, start: form.start, end: form.end }],
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Invalid class details.');
      return;
    }
    onCreate(buildCreatedClass(form, parsed.data.name));
    setForm(DEFAULT_FORM);
    setError(null);
    setOpen(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="button button-primary min-h-[44px] px-4 py-2 text-[13.5px]">
        <Lineicons icon={PlusStroke} size={15} />
        <span>Add Class</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[95] bg-black/50 backdrop-blur-xs" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-[100] w-[min(460px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-2xl">
          <DialogHeader />
          <ClassFormBody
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
