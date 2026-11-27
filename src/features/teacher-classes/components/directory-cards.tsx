'use client';

import { Select } from '@base-ui/react/select';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  CheckStroke,
  ChevronDownStroke,
  Layout9Stroke,
  MenuHamburger1Stroke,
} from '@lineiconshq/free-icons';
import { SegmentedProgressTrack } from '@/components/ui/charts/segmented-progress-track';
import { UserIdentityCell } from '@/components/ui/data-table/user-avatar';
import type { StudentDirectoryItem } from '@/lib/mock/analytics-data';

export function CourseFilterSelect({
  courses,
  value,
  onChange,
}: {
  courses: string[];
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <Select.Root value={value} onValueChange={(v) => v && onChange(v)}>
      <Select.Trigger className="inline-flex items-center justify-between gap-2 min-h-[44px] px-3.5 rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] text-[13px] font-heading font-semibold text-[var(--ink)]">
        <Select.Value>{value}</Select.Value>
        <Lineicons icon={ChevronDownStroke} size={13} />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6} className="z-[90]">
          <Select.Popup className="min-w-[160px] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-xl">
            <Select.List>
              {courses.map((opt) => (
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

export function StudentGridCard({ item }: { item: StudentDirectoryItem }) {
  const atRisk = item.attendanceRate < 80;
  return (
    <div
      className={`app-card p-5 space-y-3.5 ${
        atRisk ? 'border-[var(--danger)]/45' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <UserIdentityCell
          name={item.name}
          subtitle={`${item.studentCode} · ${item.lastSeen}`}
        />
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-heading font-semibold shrink-0 ${
            atRisk
              ? 'bg-[var(--danger-subtle)] text-[var(--danger-ink)]'
              : 'bg-[var(--success-subtle)] text-[var(--success-ink)]'
          }`}
        >
          {atRisk ? 'At Risk' : 'Good'}
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {item.courseCodes.map((code) => (
          <span
            key={code}
            className="rounded-md bg-[var(--paper)] border border-[var(--line)] px-2 py-0.5 text-[11px] font-heading font-medium text-[var(--ink)]"
          >
            {code}
          </span>
        ))}
      </div>
      <SegmentedProgressTrack label="Rate" percent={item.attendanceRate} />
    </div>
  );
}

export function StudentListRow({ item }: { item: StudentDirectoryItem }) {
  const atRisk = item.attendanceRate < 80;
  return (
    <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <UserIdentityCell
        name={item.name}
        subtitle={`${item.studentCode} · ${item.email}`}
      />
      <div className="flex flex-wrap items-center gap-3 sm:gap-5">
        <span className="text-[12px] text-[var(--muted)]">
          {item.courseCodes.join(', ')}
        </span>
        <span className="font-heading text-[13.5px] font-bold text-[var(--ink)] tabular-nums">
          {item.attendanceRate.toFixed(1)}%
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-heading font-semibold ${
            atRisk
              ? 'bg-[var(--danger-subtle)] text-[var(--danger-ink)]'
              : 'bg-[var(--success-subtle)] text-[var(--success-ink)]'
          }`}
        >
          {atRisk ? `${item.missedStreak} missed` : 'On Track'}
        </span>
      </div>
    </div>
  );
}

export function DirectoryViewButtons({
  viewMode,
  onMode,
}: {
  viewMode: 'grid' | 'list';
  onMode: (next: 'grid' | 'list') => void;
}) {
  return (
    <div className="inline-flex items-center rounded-lg border border-[var(--line)] bg-[var(--surface)] p-1 gap-1">
      <button
        type="button"
        onClick={() => onMode('grid')}
        aria-label="Grid view"
        aria-pressed={viewMode === 'grid'}
        className={`w-11 h-11 rounded-md inline-flex items-center justify-center ${
          viewMode === 'grid'
            ? 'bg-[var(--primary)] text-white'
            : 'text-[var(--muted)] hover:text-[var(--ink)]'
        }`}
      >
        <Lineicons icon={Layout9Stroke} size={16} />
      </button>
      <button
        type="button"
        onClick={() => onMode('list')}
        aria-label="List view"
        aria-pressed={viewMode === 'list'}
        className={`w-11 h-11 rounded-md inline-flex items-center justify-center ${
          viewMode === 'list'
            ? 'bg-[var(--primary)] text-white'
            : 'text-[var(--muted)] hover:text-[var(--ink)]'
        }`}
      >
        <Lineicons icon={MenuHamburger1Stroke} size={16} />
      </button>
    </div>
  );
}

export function EmptyDirectoryMatches({ onReset }: { onReset: () => void }) {
  return (
    <div className="app-card p-8 text-center space-y-3">
      <p className="text-[14px] text-[var(--muted)]">
        No students match your current search or course filter.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="button button-secondary min-h-[44px] px-4 py-2 text-[13px]"
      >
        Reset filters
      </button>
    </div>
  );
}
