'use client';

import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { Camera1Stroke } from '@lineiconshq/free-icons';
import { StatusBadge } from '@/components/ui/status-badge';
import type { ClassScheduleItem, ClassroomItem } from '@/lib/mock/app-data';

export type Weekday = ClassScheduleItem['day'];

export interface WeekSlotEntry {
  course: ClassroomItem;
  slot: ClassScheduleItem;
}

export function formatTime12h(hhmm: string): string {
  const [hStr = '0', mStr = '00'] = hhmm.split(':');
  const h = Number(hStr);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${mStr} ${period}`;
}

export function slotDurationHours(start: string, end: string): number {
  const [sh = 0, sm = 0] = start.split(':').map(Number);
  const [eh = 0, em = 0] = end.split(':').map(Number);
  return Math.max(0, (eh * 60 + em - (sh * 60 + sm)) / 60);
}

export function DaySlotCard({
  entry,
  isLive,
}: {
  entry: WeekSlotEntry;
  isLive: boolean;
}) {
  const { course, slot } = entry;
  return (
    <div
      className={`rounded-xl border bg-[var(--paper)] p-3 flex flex-col gap-2 ${
        isLive ? 'border-[var(--primary)]/50' : 'border-[var(--line)]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-md border border-[var(--line)] bg-[var(--surface)] text-[var(--primary)] px-2 py-0.5 text-[11px] font-heading font-semibold">
          {course.code}
        </span>
        {isLive ? <StatusBadge kind="live" /> : null}
      </div>
      <p className="text-[12px] font-heading font-semibold text-[var(--ink)] tabular-nums">
        {formatTime12h(slot.start)} – {formatTime12h(slot.end)}
      </p>
      <p className="font-heading text-[13.5px] font-semibold text-[var(--ink)] leading-snug">
        {course.name}
      </p>
      <p className="text-[12px] text-[var(--muted)]">
        {course.room} · {course.instructor}
      </p>
      <div className="mt-auto pt-2 border-t border-[var(--line)] flex items-center justify-between gap-2">
        <Link
          href={`/classes/${course.id}`}
          className="inline-flex items-center min-h-[44px] px-1 text-[12px] font-heading font-semibold text-[var(--primary)] hover:underline"
        >
          Details
        </Link>
        {isLive ? (
          <Link
            href="/scan"
            className="inline-flex items-center gap-1 min-h-[44px] px-2.5 rounded-lg bg-[var(--primary)] text-white text-[11.5px] font-heading font-semibold"
          >
            <Lineicons icon={Camera1Stroke} size={13} />
            <span>Check In</span>
          </Link>
        ) : null}
      </div>
    </div>
  );
}
