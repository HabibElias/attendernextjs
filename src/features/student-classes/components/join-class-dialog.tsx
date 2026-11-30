'use client';

import { useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { PlusStroke, XmarkCircleStroke } from '@lineiconshq/free-icons';
import { CourseDiscoverPicker } from '@/components/app/course-discover-picker';
import type { WorkspaceMutationOutcome } from '@/components/app/preview-collections';
import type { JoinRequestItem } from '@/lib/types/attender';

function RequestClassHeader() {
  return (
    <div className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--line)]">
      <div>
        <Dialog.Title className="font-heading text-[18px] font-semibold text-[var(--ink)]">
          Request Course Entry
        </Dialog.Title>
        <p className="text-[13px] text-[var(--muted)] mt-0.5">
          Search by code, title, or instructor so even shared course codes go to
          the right section.
        </p>
      </div>
      <Dialog.Close
        aria-label="Close request course dialog"
        className="w-11 h-11 rounded-lg inline-flex items-center justify-center text-[var(--muted)] hover:bg-[var(--paper)] shrink-0"
      >
        <Lineicons icon={XmarkCircleStroke} size={18} />
      </Dialog.Close>
    </div>
  );
}

export function JoinClassDialog({
  onRequestJoin,
}: {
  onRequestJoin: (
    classId: number,
    note?: string,
  ) => Promise<WorkspaceMutationOutcome<JoinRequestItem>>;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="button button-primary min-h-[44px] px-4 py-2 text-[13px] whitespace-nowrap">
        <Lineicons icon={PlusStroke} size={15} />
        <span>Request Course</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[95] bg-black/50 backdrop-blur-xs" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-[100] w-[min(560px,calc(100vw-24px))] max-h-[90dvh] overflow-y-auto -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 shadow-2xl space-y-4">
          <RequestClassHeader />
          <CourseDiscoverPicker
            key={open ? 'open' : 'closed'}
            mode="instant-request"
            onRequestJoin={onRequestJoin}
          />
          <div className="flex justify-end pt-2 border-t border-[var(--line)]">
            <Dialog.Close className="button button-secondary min-h-[44px] px-4 py-2 text-[13px]">
              Done
            </Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
