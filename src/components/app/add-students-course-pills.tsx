'use client';

import { Lineicons } from '@lineiconshq/react-lineicons';
import { CheckStroke } from '@lineiconshq/free-icons';
import type { ClassroomItem } from '@/lib/types/attender';

export function toggleCourseSelection(ids: number[], id: number) {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}

export function CourseTargetPills(props: {
  classes: ClassroomItem[];
  selectedIds: number[];
  lockedClass?: ClassroomItem;
  onToggle: (id: number) => void;
}) {
  const { classes, selectedIds, lockedClass, onToggle } = props;
  if (lockedClass) {
    return (
      <div className="rounded-lg border border-[var(--line)] bg-[var(--paper)] px-3 py-2 text-[12.5px]">
        Target Course:{' '}
        <strong className="text-[var(--ink)]">
          {lockedClass.code} — {lockedClass.name}
        </strong>
      </div>
    );
  }
  return (
    <div className="space-y-1.5">
      <p className="field-label">Enroll in Courses</p>
      <div className="flex flex-wrap gap-2">
        {classes.map((cls) => {
          const active = selectedIds.includes(cls.id);
          return (
            <button
              key={cls.id}
              type="button"
              onClick={() => onToggle(cls.id)}
              aria-pressed={active}
              className={`min-h-[40px] px-3 rounded-[var(--radius-sm)] border text-[12.5px] font-heading font-semibold inline-flex items-center gap-1.5 transition-colors ${
                active
                  ? 'border-[var(--primary)] bg-[var(--primary-subtle)] text-[var(--primary)]'
                  : 'border-[var(--line)] bg-[var(--paper)] text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {active ? <Lineicons icon={CheckStroke} size={12} /> : null}
              <span>{cls.code}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
