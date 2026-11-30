'use client';

import { useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { Pencil1Stroke, XmarkCircleStroke } from '@lineiconshq/free-icons';
import type { ClassroomItem } from '@/lib/types/attender';
import { useAppPreview } from './app-preview-context';
import { CourseForm } from './course-form';

function EditHeader({ code }: { code: string }) {
  return (
    <div className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--line)]">
      <div>
        <Dialog.Title className="font-heading text-[18px] font-semibold text-[var(--ink)]">
          Edit Course · {code}
        </Dialog.Title>
        <p className="text-[13px] text-[var(--muted)] mt-0.5">
          Update code, title, instructor name, room, and weekly meeting times.
        </p>
      </div>
      <Dialog.Close
        aria-label="Close edit course modal"
        className="w-11 h-11 rounded-lg inline-flex items-center justify-center text-[var(--muted)] hover:bg-[var(--paper)] shrink-0"
      >
        <Lineicons icon={XmarkCircleStroke} size={18} />
      </Dialog.Close>
    </div>
  );
}

export function EditClassDialog({
  course,
  compact = false,
}: {
  course: ClassroomItem;
  compact?: boolean;
}) {
  const { updateClass } = useAppPreview();
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className={`button button-secondary min-h-[44px] ${
          compact ? 'px-3 py-2 text-[12.5px]' : 'px-4 py-2 text-[13px]'
        } whitespace-nowrap`}
      >
        <Lineicons icon={Pencil1Stroke} size={14} />
        <span>Edit</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[95] bg-black/50 backdrop-blur-xs" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-[100] w-[min(620px,calc(100vw-24px))] max-h-[90dvh] overflow-y-auto -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 shadow-2xl space-y-4">
          <EditHeader code={course.code} />
          <CourseForm
            key={`${course.id}-${open ? 'open' : 'closed'}`}
            mode="edit"
            initialCourse={course}
            submitLabel="Save Changes"
            onSecondaryAction={() => setOpen(false)}
            onSubmitPayload={async (payload) => {
              const res = await updateClass({
                classId: course.id,
                ...payload,
              });
              if (res.ok) setOpen(false);
              return res;
            }}
          />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
