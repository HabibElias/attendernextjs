'use client';

import { Select } from '@base-ui/react/select';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { CheckStroke, ChevronDownStroke } from '@lineiconshq/free-icons';
import { UserIdentityCell } from '@/components/ui/data-table/user-avatar';
import { ATTENDANCE_META, getChannelLabel } from '@/components/ui/status-badge';
import type { AttendanceStatus, RosterAttendee } from '@/lib/mock/app-data';

const STATUS_ORDER: AttendanceStatus[] = [
  'present',
  'late',
  'excused',
  'absent',
];

function StatusOverrideSelect({
  value,
  studentName,
  onChange,
}: {
  value: AttendanceStatus;
  studentName: string;
  onChange: (status: AttendanceStatus) => void;
}) {
  const active = ATTENDANCE_META[value];

  return (
    <Select.Root
      value={value}
      onValueChange={(next) => next && onChange(next as AttendanceStatus)}
    >
      <Select.Trigger
        aria-label={`Set attendance status for ${studentName}`}
        className={`inline-flex items-center justify-between gap-2 min-h-[44px] min-w-[132px] px-3 rounded-[var(--radius-sm)] border bg-[var(--surface)] text-[12.5px] font-heading font-semibold hover:border-[var(--primary)] transition-colors ${active.borderClass}`}
      >
        <span className={`inline-flex items-center gap-1.5 ${active.inkClass}`}>
          <Lineicons icon={active.icon} size={12} strokeWidth={2.2} />
          <Select.Value>{active.label}</Select.Value>
        </span>
        <Lineicons icon={ChevronDownStroke} size={12} />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6} className="z-[90]">
          <Select.Popup className="min-w-[144px] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-xl">
            <Select.List>
              {STATUS_ORDER.map((status) => (
                <Select.Item
                  key={status}
                  value={status}
                  className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[12.5px] font-medium text-[var(--ink)] cursor-pointer outline-none data-[highlighted]:bg-[var(--primary-subtle)] data-[highlighted]:text-[var(--primary)]"
                >
                  <Select.ItemText>
                    {ATTENDANCE_META[status].label}
                  </Select.ItemText>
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

export function RosterSummaryStrip({
  className,
  isLive,
  roster,
}: {
  className: string;
  isLive: boolean;
  roster: RosterAttendee[];
}) {
  const present = roster.filter((r) => r.status === 'present').length;
  const late = roster.filter((r) => r.status === 'late').length;
  const absent = roster.filter((r) => r.status === 'absent').length;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--line)]">
      <div>
        <h2 className="font-heading text-[16px] font-semibold text-[var(--ink)]">
          Session Roster · {className}
        </h2>
        <p className="text-[12.5px] text-[var(--muted)] tabular-nums">
          {present + late} of {roster.length} checked in ·{' '}
          {isLive ? 'Updating live' : 'Window closed (overrides active)'}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-[12px] font-heading font-semibold tabular-nums">
        <span className="rounded-full bg-[var(--success-subtle)] text-[var(--success-ink)] px-2.5 py-0.5">
          {present} Present
        </span>
        <span className="rounded-full bg-[var(--warning-subtle)] text-[var(--warning-ink)] px-2.5 py-0.5">
          {late} Late
        </span>
        <span className="rounded-full border border-[var(--line)] bg-[var(--paper)] text-[var(--muted)] px-2.5 py-0.5">
          {absent} Pending
        </span>
      </div>
    </div>
  );
}

export function RosterRow({
  row,
  onChange,
}: {
  row: RosterAttendee;
  onChange: (status: AttendanceStatus) => void;
}) {
  const method = row.channel ? ` · ${getChannelLabel(row.channel)}` : '';
  const timeText = row.checkedInAt ?? 'Awaiting check-in';

  return (
    <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
      <UserIdentityCell
        name={row.name}
        subtitle={`${row.studentCode ?? 'STU'}${method} · ${timeText}`}
      />
      <div className="flex justify-end shrink-0">
        <StatusOverrideSelect
          value={row.status}
          studentName={row.name}
          onChange={onChange}
        />
      </div>
    </div>
  );
}
