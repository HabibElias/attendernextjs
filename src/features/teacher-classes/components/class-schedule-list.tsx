'use client';

import Link from 'next/link';
import { Select } from '@base-ui/react/select';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  CalendarDaysStroke,
  CheckStroke,
  ChevronDownStroke,
  PlayStroke,
  Search1Stroke,
} from '@lineiconshq/free-icons';
import type { CreateClassInputPayload } from '@/components/app/app-preview-context';
import { EditClassDialog } from '@/components/app/edit-class-dialog';
import type { WorkspaceMutationOutcome } from '@/components/app/preview-collections';
import type { ClassroomItem } from '@/lib/types/attender';
import { AddClassDialog } from './add-class-dialog';

const DAY_FILTER_OPTIONS = [
  'All Days',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export function ClassCard({
  item,
  onStart,
}: {
  item: ClassroomItem;
  onStart: (id: number) => void;
}) {
  const scheduleSummary = item.schedules
    .map((slot) => `${slot.day.slice(0, 3)} ${slot.start}–${slot.end}`)
    .join(' · ');

  return (
    <div className="app-card p-5 flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-block rounded-md border border-[var(--line)] bg-[var(--paper)] text-[var(--primary)] px-2 py-0.5 text-[11.5px] font-heading font-semibold">
          {item.code}
        </span>
        <span className="rounded-full bg-[var(--success-subtle)] text-[var(--success-ink)] px-2.5 py-0.5 text-[11px] font-heading font-semibold shrink-0">
          Active
        </span>
      </div>

      <h2 className="font-heading text-[17px] font-semibold text-[var(--ink)] leading-snug">
        {item.name}
      </h2>

      <div className="space-y-1 text-[13px] text-[var(--muted)]">
        <p>
          {item.instructor ? `${item.instructor} · ` : ''}
          {item.room} ·{' '}
          <span className="font-medium text-[var(--ink)] tabular-nums">
            {item.enrolledCount} students
          </span>
        </p>
        <p className="flex items-center gap-1.5 tabular-nums">
          <Lineicons icon={CalendarDaysStroke} size={13} />
          <span>{scheduleSummary || 'Schedule TBA'}</span>
        </p>
      </div>

      <div className="mt-auto pt-3 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Link
            href={`/classes/${item.id}`}
            className="inline-flex items-center min-h-[44px] px-3 py-2 rounded-[var(--radius-sm)] text-[13px] font-heading font-semibold text-[var(--primary)] hover:bg-[var(--primary-subtle)] transition-colors"
          >
            View Class
          </Link>
          <EditClassDialog compact course={item} />
        </div>
        <button
          type="button"
          onClick={() => onStart(item.id)}
          className="button button-secondary min-h-[44px] px-4 py-2 text-[13px]"
        >
          <Lineicons icon={PlayStroke} size={14} />
          <span>Start Session</span>
        </button>
      </div>
    </div>
  );
}

function DayFilterSelect({
  dayFilter,
  onDayFilter,
}: {
  dayFilter: string;
  onDayFilter: (v: string) => void;
}) {
  return (
    <Select.Root value={dayFilter} onValueChange={(v) => v && onDayFilter(v)}>
      <Select.Trigger className="inline-flex items-center justify-between gap-2 min-h-[44px] px-3.5 rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] text-[13px] font-heading font-semibold text-[var(--ink)]">
        <Select.Value>{dayFilter}</Select.Value>
        <Lineicons icon={ChevronDownStroke} size={13} />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6} className="z-[90]">
          <Select.Popup className="min-w-[160px] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-xl">
            <Select.List>
              {DAY_FILTER_OPTIONS.map((opt) => (
                <Select.Item
                  key={opt}
                  value={opt}
                  className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13px] text-[var(--ink)] cursor-pointer data-[highlighted]:bg-[var(--primary-subtle)]"
                >
                  <Select.ItemText>{opt}</Select.ItemText>
                  <Select.ItemIndicator>
                    <Lineicons icon={CheckStroke} size={12} />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

export function ClassesToolbar({
  query,
  onQuery,
  dayFilter,
  onDayFilter,
  onCreate,
}: {
  query: string;
  onQuery: (v: string) => void;
  dayFilter: string;
  onDayFilter: (v: string) => void;
  onCreate: (
    item: CreateClassInputPayload,
  ) => Promise<WorkspaceMutationOutcome<ClassroomItem>>;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1">
        <label className="relative flex-1 sm:max-w-[320px]">
          <span className="sr-only">Search courses</span>
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]">
            <Lineicons icon={Search1Stroke} size={15} />
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Filter by course or code..."
            className="field-input pl-9 min-h-[44px] py-2 text-[13.5px]"
          />
        </label>
        <DayFilterSelect dayFilter={dayFilter} onDayFilter={onDayFilter} />
      </div>
      <AddClassDialog onCreate={onCreate} />
    </div>
  );
}
