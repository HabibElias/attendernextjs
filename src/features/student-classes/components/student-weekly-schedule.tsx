'use client';

import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { CalendarDaysStroke } from '@lineiconshq/free-icons';
import type { ClassroomItem, LiveSessionState } from '@/lib/mock/app-data';
import {
  DaySlotCard,
  slotDurationHours,
  type Weekday,
  type WeekSlotEntry,
} from './weekly-schedule-slot';

const WEEKDAYS: Weekday[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
];

function DayColumn({
  day,
  slots,
  liveClassId,
}: {
  day: Weekday;
  slots: WeekSlotEntry[];
  liveClassId: number | null;
}) {
  return (
    <div className="app-card p-3.5 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--line)]">
        <h2 className="font-heading text-[14px] font-semibold text-[var(--ink)]">
          {day}
        </h2>
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-heading font-semibold tabular-nums ${
            slots.length > 0
              ? 'bg-[var(--primary-subtle)] text-[var(--primary)]'
              : 'bg-[var(--paper)] border border-[var(--line)] text-[var(--muted)]'
          }`}
        >
          {slots.length === 0
            ? 'Free'
            : `${slots.length} ${slots.length === 1 ? 'class' : 'classes'}`}
        </span>
      </div>

      {slots.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--line)] px-3 py-6 text-center text-[12px] text-[var(--muted)] my-auto">
          No classes scheduled
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {slots.map((entry) => (
            <DaySlotCard
              key={`${entry.course.id}-${entry.slot.id}`}
              entry={entry}
              isLive={liveClassId === entry.course.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function WeeklySummaryBanner({
  sessionCount,
  totalHours,
  courseCount,
}: {
  sessionCount: number;
  totalHours: number;
  courseCount: number;
}) {
  return (
    <div className="app-card px-4 py-3.5 flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="w-9 h-9 rounded-lg bg-[var(--primary-subtle)] text-[var(--primary)] flex items-center justify-center shrink-0">
          <Lineicons icon={CalendarDaysStroke} size={17} />
        </span>
        <div className="min-w-0">
          <p className="font-heading text-[14px] font-semibold text-[var(--ink)]">
            Whole Week Class Schedule
          </p>
          <p className="text-[12.5px] text-[var(--muted)] tabular-nums">
            {sessionCount} weekly sessions · {totalHours.toFixed(1)} hrs across{' '}
            {courseCount} courses
          </p>
        </div>
      </div>
      <Link
        href="/calendar"
        className="text-[12.5px] font-heading font-semibold text-[var(--primary)] hover:underline whitespace-nowrap shrink-0"
      >
        Month Calendar
      </Link>
    </div>
  );
}

export function StudentWeeklySchedule({
  classes,
  session,
}: {
  classes: ClassroomItem[];
  session: LiveSessionState;
}) {
  const allEntries: WeekSlotEntry[] = classes.flatMap((course) =>
    course.schedules.map((slot) => ({ course, slot })),
  );
  const totalHours = allEntries.reduce(
    (sum, item) => sum + slotDurationHours(item.slot.start, item.slot.end),
    0,
  );
  const activeDays: Weekday[] = [
    ...WEEKDAYS,
    ...(['Saturday', 'Sunday'] as const).filter((d) =>
      allEntries.some((entry) => entry.slot.day === d),
    ),
  ];

  return (
    <div className="space-y-4">
      <WeeklySummaryBanner
        sessionCount={allEntries.length}
        totalHours={totalHours}
        courseCount={classes.length}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-stretch">
        {activeDays.map((day) => {
          const daySlots = allEntries
            .filter((entry) => entry.slot.day === day)
            .sort((a, b) => a.slot.start.localeCompare(b.slot.start));
          return (
            <DayColumn
              key={day}
              day={day}
              slots={daySlots}
              liveClassId={session.isActive ? session.classId : null}
            />
          );
        })}
      </div>
    </div>
  );
}
