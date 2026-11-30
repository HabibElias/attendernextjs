'use client';

import { useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { PlusStroke, XmarkCircleStroke } from '@lineiconshq/free-icons';
import {
  useAppPreview,
  type CreateClassInputPayload,
} from '@/components/app/app-preview-context';
import { CourseForm } from '@/components/app/course-form';
import type { WorkspaceMutationOutcome } from '@/components/app/preview-collections';
import type { ClassroomItem } from '@/lib/types/attender';

function DialogHeader() {
  return (
    <div className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--line)]">
      <div>
        <Dialog.Title className="font-heading text-[18px] font-semibold text-[var(--ink)]">
          Create New Course
        </Dialog.Title>
        <Dialog.Description className="text-[13px] text-[var(--muted)] mt-1">
          Add course code, instructor name, weekly schedules, and optional
          initial students.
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

export function AddClassDialog({
  onCreate,
}: {
  onCreate: (
    item: CreateClassInputPayload,
  ) => Promise<WorkspaceMutationOutcome<ClassroomItem>>;
}) {
  const { profile } = useAppPreview();
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="button button-primary min-h-[44px] px-4 py-2 text-[13.5px]">
        <Lineicons icon={PlusStroke} size={15} />
        <span>Add Class</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[95] bg-black/50 backdrop-blur-xs" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-[100] w-[min(620px,calc(100vw-24px))] max-h-[90dvh] overflow-y-auto -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 shadow-2xl space-y-4">
          <DialogHeader />
          <CourseForm
            key={open ? 'open' : 'closed'}
            mode="create"
            defaultInstructorName={profile.name}
            submitLabel="Create Course"
            onSecondaryAction={() => setOpen(false)}
            onSubmitPayload={async (payload) => {
              const res = await onCreate(payload);
              if (res.ok) setOpen(false);
              return res;
            }}
          />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
