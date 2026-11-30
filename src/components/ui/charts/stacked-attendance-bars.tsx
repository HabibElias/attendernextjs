'use client';

import { useState } from 'react';
import type { AttendanceTrendPoint } from '@/lib/mock/analytics-data';

function StackedColumn({
  point,
  maxTotal,
  selected,
  onSelect,
}: {
  point: AttendanceTrendPoint;
  maxTotal: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const heightPct = (n: number) =>
    Math.max(4, Math.round((n / maxTotal) * 100));
  const summary = `${point.label}: ${point.present} present, ${point.late} late, ${point.excused} excused, ${point.absent} absent`;

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={onSelect}
      aria-pressed={selected}
      aria-label={summary}
      className={`group flex flex-col items-center gap-2 rounded-lg p-1.5 min-h-[44px] transition-colors ${
        selected ? 'bg-[var(--paper)]' : 'hover:bg-[var(--paper)]/60'
      }`}
    >
      <div className="w-6 sm:w-7 h-32 rounded-lg bg-[var(--paper)] border border-[var(--line)] p-0.5 flex flex-col-reverse gap-0.5 overflow-hidden">
        <div
          className="w-full rounded-xs bg-[var(--success)]"
          style={{ height: `${heightPct(point.present)}%` }}
        />
        <div
          className="w-full rounded-xs bg-[var(--primary)]"
          style={{ height: `${heightPct(point.excused)}%` }}
        />
        <div
          className="w-full rounded-xs bg-[var(--warning)]"
          style={{ height: `${heightPct(point.late)}%` }}
        />
        <div
          className="w-full rounded-xs bg-[var(--danger)]"
          style={{ height: `${heightPct(point.absent)}%` }}
        />
      </div>
      <span
        className={`text-[11px] font-heading tabular-nums truncate max-w-full ${
          selected ? 'font-semibold text-[var(--ink)]' : 'text-[var(--muted)]'
        }`}
      >
        {point.label}
      </span>
    </button>
  );
}

function ActivePeriodBadge({ point }: { point?: AttendanceTrendPoint }) {
  if (!point) return null;
  return (
    <div
      aria-live="polite"
      className="flex flex-wrap items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1 text-[11.5px] font-heading tabular-nums"
    >
      <span className="font-semibold text-[var(--ink)]">{point.label}:</span>
      <span className="text-[var(--success-ink)]">{point.present} Present</span>
      <span className="text-[var(--warning-ink)]">{point.late} Late</span>
      <span className="text-[var(--danger-ink)]">{point.absent} Absent</span>
    </div>
  );
}

function StackedBarsLegend() {
  const items = [
    { label: 'Present', tone: 'bg-[var(--success)]' },
    { label: 'Excused', tone: 'bg-[var(--primary)]' },
    { label: 'Late', tone: 'bg-[var(--warning)]' },
    { label: 'Absent', tone: 'bg-[var(--danger)]' },
  ];
  return (
    <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[var(--line)] text-[11.5px] text-[var(--muted)]">
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <span className={`w-2.5 h-2.5 rounded-full ${item.tone}`} />
          {item.label}
        </span>
      ))}
    </div>
  );
}

export function StackedAttendanceBars({
  data,
  title = 'Attendance Overview',
}: {
  data: AttendanceTrendPoint[];
  title?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(Math.max(0, data.length - 1));
  const active = data[activeIndex] ?? data[0];
  const maxTotal = Math.max(
    1,
    ...data.map((d) => d.present + d.late + d.excused + d.absent),
  );

  return (
    <section className="app-card p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-heading text-[16px] font-semibold text-[var(--ink)]">
          {title}
        </h2>
        <ActivePeriodBadge point={active} />
      </div>
      {data.length === 0 ? (
        <p className="py-8 text-center text-[13px] text-[var(--muted)]">
          No completed session attendance trends recorded yet.
        </p>
      ) : (
        <div className="grid grid-cols-6 gap-1 sm:gap-2 items-end pt-1">
          {data.map((point, idx) => (
            <StackedColumn
              key={`${point.label}-${idx}`}
              point={point}
              maxTotal={maxTotal}
              selected={idx === activeIndex}
              onSelect={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      )}
      <StackedBarsLegend />
    </section>
  );
}
