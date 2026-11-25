import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  CheckStroke,
  Shield2CheckStroke,
  StopwatchStroke,
  TargetUserStroke,
  TrendUp1Stroke,
  XmarkCircleStroke,
} from '@lineiconshq/free-icons';
import { PhoneStatusBar } from '@/components/ui/phone-status-bar';

const WEEKLY_BARS = [
  { day: 'Mon', pct: 86, highlight: false },
  { day: 'Tue', pct: 94, highlight: false },
  { day: 'Wed', pct: 78, highlight: true },
  { day: 'Thu', pct: 96, highlight: false },
  { day: 'Fri', pct: 89, highlight: false },
];

export function CheckinMockup() {
  return (
    <div className="relative landing-phone-stage flex items-end justify-center pt-14 px-4 min-h-[280px] w-full">
      <div className="landing-phone-flush w-[184px] min-h-[218px] flex flex-col justify-between">
        <PhoneStatusBar compact />
        <div className="px-4 pt-2.5 pb-7 text-center">
          <div className="w-10 h-10 rounded-full bg-[var(--success-subtle)] text-[var(--success)] ring-4 ring-[var(--success)]/15 flex items-center justify-center mx-auto mb-2.5">
            <Lineicons icon={CheckStroke} size={18} strokeWidth={2.2} />
          </div>
          <p className="font-heading text-[13px] font-bold text-[var(--ink)]">
            Marked present
          </p>
          <p className="text-[11px] text-[var(--muted)] mt-1">
            Room 204 · 09:02 AM
          </p>
          <div className="mt-3.5 rounded-lg bg-[var(--primary)] text-white text-[11px] font-semibold py-2">
            Done
          </div>
        </div>
      </div>

      <div className="landing-float-chip px-3 py-1.5 flex items-center gap-2 absolute right-3 top-4 z-10">
        <span className="w-5 h-5 rounded-full bg-[var(--success)] text-white flex items-center justify-center shrink-0">
          <Lineicons icon={CheckStroke} size={11} strokeWidth={2.4} />
        </span>
        <span className="text-[11px] font-heading font-semibold text-[var(--ink)]">
          Status: Present
        </span>
      </div>

      <div className="landing-float-chip px-3 py-1.5 flex items-center gap-2 absolute left-3 top-14 z-10">
        <span className="w-5 h-5 rounded-full bg-[var(--primary-subtle)] text-[var(--primary)] flex items-center justify-center shrink-0">
          <Lineicons icon={StopwatchStroke} size={12} />
        </span>
        <span className="text-[11px] font-heading font-semibold text-[var(--ink)] tabular-nums">
          9:02 AM · On time
        </span>
      </div>
    </div>
  );
}

export function RosterMockup() {
  return (
    <div className="relative pt-5 px-4 pb-3 flex flex-col items-center">
      <div className="w-full max-w-[292px] rounded-2xl bg-[var(--phone-screen)] border border-[var(--line)] p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="font-heading text-[13px] font-bold text-[var(--ink)]">
              CS 301 · Live Roster
            </p>
            <p className="text-[11px] text-[var(--muted)] mt-0.5">
              Mon 09:00 – 10:30
            </p>
          </div>
          <span className="rounded-full bg-[var(--primary-subtle)] text-[var(--primary)] text-[11px] font-bold px-2.5 py-1 tabular-nums">
            28 / 32
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between rounded-xl bg-[var(--phone-card)] px-3 py-2">
            <span className="text-[12px] font-medium text-[var(--ink)]">
              Hanna Tesfaye
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--success-subtle)] text-[var(--success-ink)] text-[10px] font-semibold px-2.5 py-0.5">
              <Lineicons icon={CheckStroke} size={11} /> Present
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[var(--phone-card)] px-3 py-2">
            <span className="text-[12px] font-medium text-[var(--ink)]">
              Selam Bekele
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--warning-subtle)] text-[var(--warning-ink)] text-[10px] font-semibold px-2.5 py-0.5">
              <Lineicons icon={StopwatchStroke} size={11} /> Late
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function StatusMockup() {
  const rows = [
    {
      label: 'Present',
      note: 'Checked in on time',
      badge: 'bg-[var(--success-subtle)] text-[var(--success-ink)]',
      icon: TargetUserStroke,
    },
    {
      label: 'Late',
      note: 'Verified after grace window',
      badge: 'bg-[var(--warning-subtle)] text-[var(--warning-ink)]',
      icon: StopwatchStroke,
    },
    {
      label: 'Absent',
      note: 'No session check-in recorded',
      badge: 'bg-[var(--danger-subtle)] text-[var(--danger-ink)]',
      icon: XmarkCircleStroke,
    },
  ];

  return (
    <div className="px-4 pt-4 pb-5 flex flex-col gap-2.5">
      {rows.map(({ label, note, badge, icon }) => (
        <div
          key={label}
          className="rounded-xl bg-[var(--phone-screen)] border border-[var(--line)] px-3.5 py-2.5 flex items-center justify-between gap-3 shadow-2xs"
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${badge}`}
            >
              <Lineicons icon={icon} size={14} />
            </span>
            <div>
              <p className="font-heading text-[12px] font-semibold text-[var(--ink)] leading-tight">
                {label}
              </p>
              <p className="text-[11px] text-[var(--muted)] mt-0.5">{note}</p>
            </div>
          </div>
          <Lineicons
            icon={Shield2CheckStroke}
            size={16}
            className="text-[var(--headline-accent)] shrink-0"
          />
        </div>
      ))}
    </div>
  );
}

export function ReportsMockup() {
  return (
    <div className="p-5 flex items-center justify-center w-full">
      <div className="w-full max-w-[308px] rounded-2xl bg-[var(--phone-screen)] border border-[var(--line)] p-4 shadow-sm">
        <div className="flex items-start justify-between gap-2 mb-4">
          <div>
            <p className="font-heading text-[13px] font-bold text-[var(--ink)]">
              Weekly attendance
            </p>
            <p className="text-[11px] text-[var(--muted)] mt-0.5">
              Software Engineering
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--success-subtle)] text-[var(--success-ink)] text-[11px] font-semibold px-2.5 py-1 tabular-nums">
            <Lineicons icon={TrendUp1Stroke} size={12} />
            92% · +4%
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2 items-end h-[112px] pt-2">
          {WEEKLY_BARS.map((bar) => (
            <div
              key={bar.day}
              className="flex flex-col items-center gap-1.5 h-full justify-end"
            >
              <div
                className={`w-full rounded-t-lg transition-colors ${
                  bar.highlight ? 'bg-[var(--accent)]' : 'bg-[var(--primary)]'
                }`}
                style={{ height: `${bar.pct}%` }}
              />
              <span className="text-[11px] font-medium text-[var(--muted)]">
                {bar.day}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
