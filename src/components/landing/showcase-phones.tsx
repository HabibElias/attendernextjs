import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  Camera1Stroke,
  CheckStroke,
  TrendUp1Stroke,
} from '@lineiconshq/free-icons';
import { PhoneStatusBar } from '@/components/ui/phone-status-bar';

function LeftPhone() {
  return (
    <div className="hidden sm:block landing-phone-flush w-[214px] min-h-[256px] -rotate-6 translate-y-6">
      <PhoneStatusBar compact />
      <div className="p-5 pt-3 text-center">
        <span className="w-10 h-10 rounded-full bg-[var(--success-subtle)] text-[var(--success)] ring-4 ring-[var(--success)]/15 flex items-center justify-center mx-auto mb-3">
          <Lineicons icon={CheckStroke} size={18} strokeWidth={2.4} />
        </span>
        <p className="font-heading text-[14px] font-bold text-[var(--ink)]">
          You&apos;re marked present
        </p>
        <p className="text-[11px] text-[var(--muted)] mt-1">
          Software Engineering · Room 204
        </p>
        <div className="mt-4 rounded-xl bg-[var(--phone-card)] border border-[var(--line)] p-3 text-left">
          <p className="text-[10px] text-[var(--muted)]">Check-in time</p>
          <p className="text-[12px] font-semibold text-[var(--ink)] tabular-nums mt-0.5">
            09:02 AM · Verified
          </p>
        </div>
      </div>
    </div>
  );
}

function CenterPhone() {
  const rows = [
    {
      name: 'Hanna Tesfaye',
      status: 'Present',
      tone: 'bg-[var(--success-subtle)] text-[var(--success-ink)]',
    },
    {
      name: 'Abel Girma',
      status: 'Present',
      tone: 'bg-[var(--success-subtle)] text-[var(--success-ink)]',
    },
    {
      name: 'Selam Bekele',
      status: 'Late',
      tone: 'bg-[var(--warning-subtle)] text-[var(--warning-ink)]',
    },
    {
      name: 'Yonas Alemu',
      status: 'Absent',
      tone: 'bg-[var(--danger-subtle)] text-[var(--danger-ink)]',
    },
  ];

  return (
    <div className="landing-phone-flush w-full max-w-[266px] min-h-[320px] z-10">
      <PhoneStatusBar />
      <div className="bg-[var(--primary)] text-white px-4 py-3.5 text-left">
        <p className="text-[10px] uppercase tracking-wider opacity-85">
          Today · Mon 23 Nov
        </p>
        <p className="font-heading text-[15px] font-bold mt-0.5">
          Software Engineering
        </p>
        <p className="text-[11px] opacity-90 tabular-nums mt-0.5">
          28 present · 2 late · 2 absent
        </p>
      </div>
      <div className="p-3.5 pb-7 flex flex-col gap-2 bg-[var(--phone-screen)]">
        {rows.map((row) => (
          <div
            key={row.name}
            className="flex items-center justify-between rounded-xl bg-[var(--phone-card)] border border-[var(--line)] px-3 py-2"
          >
            <span className="text-[12px] font-medium text-[var(--ink)]">
              {row.name}
            </span>
            <span
              className={`rounded-full text-[10px] font-semibold px-2 py-0.5 ${row.tone}`}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RightPhone() {
  return (
    <div className="hidden sm:block landing-phone-flush w-[214px] min-h-[256px] rotate-6 translate-y-6 text-left">
      <PhoneStatusBar compact />
      <div className="p-5 pt-3">
        <div className="flex items-center justify-between mb-3">
          <p className="font-heading text-[13px] font-bold text-[var(--ink)]">
            Term Summary
          </p>
          <Lineicons
            icon={TrendUp1Stroke}
            size={16}
            className="text-[var(--success)]"
          />
        </div>
        <p className="font-heading text-[26px] font-bold text-[var(--headline-accent)] tabular-nums">
          94.2%
        </p>
        <p className="text-[11px] text-[var(--muted)] mb-4 mt-0.5">
          Across 18 active lectures
        </p>
        <div className="rounded-xl bg-[var(--phone-card)] border border-[var(--line)] p-3 flex items-center gap-2">
          <Lineicons
            icon={Camera1Stroke}
            size={15}
            className="text-[var(--headline-accent)] shrink-0"
          />
          <span className="text-[11px] font-medium text-[var(--ink)]">
            CSV export ready
          </span>
        </div>
      </div>
    </div>
  );
}

export function ShowcasePhones() {
  return (
    <div className="relative pt-6 overflow-hidden w-full">
      <div className="flex items-end justify-center gap-4 md:gap-7 px-4">
        <LeftPhone />
        <CenterPhone />
        <RightPhone />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[var(--surface)] to-transparent z-20"
      />
    </div>
  );
}
