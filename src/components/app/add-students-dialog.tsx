'use client';

import { useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Tabs } from '@base-ui/react/tabs';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { PlusStroke, XmarkCircleStroke } from '@lineiconshq/free-icons';
import type { ClassroomItem } from '@/lib/types/attender';
import { useAppPreview } from './app-preview-context';
import {
  BulkStudentsTanStackForm,
  SingleStudentTanStackForm,
} from './add-students-forms';

type EntryTab = 'single' | 'bulk';

function AddStudentsHeader({ lockedClass }: { lockedClass?: ClassroomItem }) {
  return (
    <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[var(--line)]">
      <div>
        <Dialog.Title className="font-heading text-[18px] font-semibold text-[var(--ink)]">
          {lockedClass ? `Add Students · ${lockedClass.code}` : 'Add Students'}
        </Dialog.Title>
        <p className="text-[13px] text-[var(--muted)] mt-0.5">
          Enroll existing Attender student accounts individually or in bulk by
          email.
        </p>
      </div>
      <Dialog.Close
        aria-label="Close add students dialog"
        className="w-11 h-11 rounded-lg inline-flex items-center justify-center text-[var(--muted)] hover:bg-[var(--paper)] shrink-0"
      >
        <Lineicons icon={XmarkCircleStroke} size={18} />
      </Dialog.Close>
    </div>
  );
}

function AddStudentsTabs({
  tab,
  onTab,
}: {
  tab: EntryTab;
  onTab: (next: EntryTab) => void;
}) {
  return (
    <Tabs.Root value={tab} onValueChange={(v) => onTab(v as EntryTab)}>
      <Tabs.List className="grid grid-cols-2 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-1 gap-1">
        <Tabs.Tab
          value="single"
          className="min-h-[44px] px-3 rounded-lg text-[12.5px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--surface)] data-[active]:text-[var(--ink)] data-[active]:shadow-xs"
        >
          Single Student
        </Tabs.Tab>
        <Tabs.Tab
          value="bulk"
          className="min-h-[44px] px-3 rounded-lg text-[12.5px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--surface)] data-[active]:text-[var(--ink)] data-[active]:shadow-xs"
        >
          Bulk by Email
        </Tabs.Tab>
      </Tabs.List>
    </Tabs.Root>
  );
}

function AddStudentsActions({ tab }: { tab: EntryTab }) {
  return (
    <div className="pt-3 border-t border-[var(--line)] flex flex-wrap justify-end gap-2">
      <Dialog.Close className="button button-secondary min-h-[44px] px-4 py-2 text-[13px]">
        Cancel
      </Dialog.Close>
      <button
        type="submit"
        form={tab === 'single' ? 'single-student-form' : 'bulk-student-form'}
        className="button button-primary min-h-[44px] px-4 py-2 text-[13px]"
      >
        {tab === 'single' ? 'Add Student' : 'Enroll Students'}
      </button>
    </div>
  );
}

export function AddStudentsDialog({
  lockedClass,
  onAdded,
}: {
  lockedClass?: ClassroomItem;
  onAdded?: (message: string) => void;
}) {
  const { classes, enrollStudents } = useAppPreview();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<EntryTab>('single');

  async function handleEnroll(entries: Parameters<typeof enrollStudents>[0]) {
    const res = await enrollStudents(entries);
    if (!res.error) {
      const base = `Added ${res.addedCount}, updated ${res.updatedCount} enrollment(s).`;
      const skipped =
        res.missingEmails && res.missingEmails.length > 0
          ? ` Skipped missing student account(s): ${res.missingEmails.join(', ')}.`
          : '';
      onAdded?.(`${base}${skipped}`);
      setOpen(false);
    }
    return res;
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="button button-primary min-h-[44px] px-4 py-2 text-[13px] whitespace-nowrap">
        <Lineicons icon={PlusStroke} size={15} />
        <span>Add Students</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[95] bg-black/55 backdrop-blur-xs" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-[100] w-[min(560px,calc(100vw-24px))] max-h-[90dvh] overflow-y-auto -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 shadow-2xl">
          <AddStudentsHeader lockedClass={lockedClass} />
          <div className="pt-4 space-y-4">
            <AddStudentsTabs tab={tab} onTab={setTab} />
            {tab === 'single' ? (
              <SingleStudentTanStackForm
                key={`single-${open}`}
                classes={classes}
                lockedClass={lockedClass}
                onEnroll={handleEnroll}
              />
            ) : (
              <BulkStudentsTanStackForm
                key={`bulk-${open}`}
                classes={classes}
                lockedClass={lockedClass}
                onEnroll={handleEnroll}
              />
            )}
            <AddStudentsActions tab={tab} />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
