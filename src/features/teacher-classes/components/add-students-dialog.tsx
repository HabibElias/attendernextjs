'use client';

import { useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Tabs } from '@base-ui/react/tabs';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { PlusStroke, XmarkCircleStroke } from '@lineiconshq/free-icons';
import { BulkEmailFields, SingleStudentFields } from './add-students-fields';
import { useEnrollmentDrafts, type EntryTab } from './use-student-enrollment';

function AddStudentsHeader() {
  return (
    <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[var(--line)]">
      <div>
        <Dialog.Title className="font-heading text-[18px] font-semibold text-[var(--ink)]">
          Add Students
        </Dialog.Title>
        <p className="text-[13px] text-[var(--muted)] mt-0.5">
          Enroll an individual learner or bulk-add multiple addresses by email.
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
  onAdded,
}: {
  onAdded: (message: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const state = useEnrollmentDrafts((msg) => {
    onAdded(msg);
    setOpen(false);
  });

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (next) state.setError(null);
        setOpen(next);
      }}
    >
      <Dialog.Trigger className="button button-primary min-h-[44px] px-4 py-2 text-[13px] whitespace-nowrap">
        <Lineicons icon={PlusStroke} size={15} />
        <span>Add Students</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[95] bg-black/55 backdrop-blur-xs" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-[100] w-[min(560px,calc(100vw-24px))] max-h-[90dvh] overflow-y-auto -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 shadow-2xl">
          <AddStudentsHeader />
          <div className="pt-4 space-y-4">
            <AddStudentsTabs tab={state.tab} onTab={state.setTab} />
            {state.error ? (
              <p
                role="alert"
                className="rounded-xl bg-[var(--danger-subtle)] text-[var(--danger-ink)] px-3.5 py-2.5 text-[13px] font-medium"
              >
                {state.error}
              </p>
            ) : null}
            {state.tab === 'single' ? (
              <SingleStudentFields
                classes={state.classes}
                draft={state.single}
                onPatch={state.patchSingle}
                onToggleCourse={state.toggleSingle}
                onSubmit={state.onSingleSubmit}
              />
            ) : (
              <BulkEmailFields
                classes={state.classes}
                draft={state.bulk}
                onPatch={state.patchBulk}
                onToggleCourse={state.toggleBulk}
                onSubmit={state.onBulkSubmit}
              />
            )}
            <AddStudentsActions tab={state.tab} />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
