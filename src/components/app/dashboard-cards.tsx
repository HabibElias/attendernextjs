import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  ArrowRightStroke,
  Bolt2Stroke,
  CalendarDaysStroke,
  Camera1Stroke,
  StopwatchStroke,
} from '@lineiconshq/free-icons';
import {
  MetricSummaryCard,
  type MetricSummaryProps,
} from '@/components/ui/charts/metric-summary-card';
import { UserIdentityCell } from '@/components/ui/data-table/user-avatar';
import { StatusBadge } from '@/components/ui/status-badge';
import type {
  AppRole,
  CheckInReceipt,
  LiveSessionState,
  RosterAttendee,
} from '@/lib/mock/app-data';

export function KpiGrid({ stats }: { stats: MetricSummaryProps[] }) {
  return (
    <section
      aria-label="Key metrics"
      className="grid grid-cols-2 lg:grid-cols-4 gap-3.5"
    >
      {stats.map((item) => (
        <MetricSummaryCard key={item.label} {...item} />
      ))}
    </section>
  );
}

function ActiveSessionActions({
  role,
  session,
}: {
  role: AppRole;
  session: LiveSessionState;
}) {
  const teacherHref = session.isActive
    ? `/sessions/${session.id}`
    : '/sessions';
  const href = role === 'teacher' ? teacherHref : '/scan';
  const cta = role === 'teacher' ? 'Manage Live Session' : 'Open QR Check-In';
  const Icon = role === 'teacher' ? Bolt2Stroke : Camera1Stroke;

  return (
    <div className="mt-auto pt-3 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div className="grid grid-cols-2 sm:flex items-center gap-2">
        <Link
          href={`/classes/${session.classId}`}
          className="button button-secondary min-h-[44px] px-3 py-2 text-[13px] whitespace-nowrap"
        >
          View Class
        </Link>
        <Link
          href="/calendar"
          className="button button-secondary min-h-[44px] px-3.5 py-2 text-[13px] whitespace-nowrap"
        >
          <Lineicons icon={CalendarDaysStroke} size={15} />
          <span>Calendar</span>
        </Link>
      </div>
      <Link
        href={href}
        className="button button-primary min-h-[44px] px-4 py-2 text-[13.5px] w-full sm:w-auto whitespace-nowrap"
      >
        <Lineicons icon={Icon} size={16} />
        <span>{cta}</span>
        <Lineicons icon={ArrowRightStroke} size={14} />
      </Link>
    </div>
  );
}

export function ActiveSessionHero({
  role,
  session,
}: {
  role: AppRole;
  session: LiveSessionState;
}) {
  if (!session.isActive) return null;
  const rotation =
    session.rotationSeconds > 0
      ? `rotates in ${session.secondsRemaining}s`
      : 'manual code';

  return (
    <section
      className={`app-card p-5 sm:p-6 flex flex-col gap-3 ${
        session.isActive ? 'border-[var(--primary)]/40' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="min-w-0 font-heading text-[18px] font-semibold leading-snug text-[var(--ink)] sm:text-[20px]">
          {session.className}
        </h2>
        <StatusBadge kind={session.isActive ? 'live' : 'closed'} />
      </div>
      <p className="text-[13.5px] text-[var(--muted)] flex flex-wrap items-center gap-2">
        <Lineicons icon={StopwatchStroke} size={14} />
        <span>
          {session.room} · Started {session.startedAt} ·{' '}
          {session.isActive
            ? role === 'teacher'
              ? `Code ${session.code} · ${rotation}`
              : `Check-in open · ${rotation}`
            : 'Session closed. Open Sessions hub to configure a fresh window.'}
        </span>
      </p>
      <ActiveSessionActions role={role} session={session} />
    </section>
  );
}

function RosterActivityRow({ row }: { row: RosterAttendee }) {
  return (
    <div className="py-3 flex items-center justify-between gap-3">
      <UserIdentityCell
        name={row.name}
        subtitle={
          row.checkedInAt ? `Checked in ${row.checkedInAt}` : 'Not checked in'
        }
      />
      <StatusBadge kind={row.status} />
    </div>
  );
}

function ReceiptActivityRow({ rec }: { rec: CheckInReceipt }) {
  return (
    <div className="py-3 flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[14px] font-medium text-[var(--ink)] truncate">
          {rec.className}
        </p>
        <p className="text-[12px] text-[var(--muted)] tabular-nums">
          {rec.room} · {rec.timestamp}
        </p>
      </div>
      <StatusBadge kind={rec.status} />
    </div>
  );
}

export function RecentActivityCard({
  role,
  roster,
  receipts,
}: {
  role: AppRole;
  roster: RosterAttendee[];
  receipts: CheckInReceipt[];
}) {
  const title =
    role === 'teacher' ? 'Latest Roster Check-Ins' : 'My Recent Check-Ins';

  return (
    <section className="app-card p-5">
      <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[var(--line)]">
        <h2 className="font-heading text-[15px] sm:text-[16px] font-semibold text-[var(--ink)] truncate">
          {title}
        </h2>
        <Link
          href={role === 'teacher' ? '/sessions' : '/scan'}
          className="text-[12.5px] font-heading font-semibold text-[var(--primary)] hover:underline shrink-0 whitespace-nowrap"
        >
          {role === 'teacher' ? 'Live roster' : 'Scan code'}
        </Link>
      </div>
      <div className="divide-y divide-[var(--line)]">
        {role === 'teacher'
          ? roster
              .slice(0, 4)
              .map((row) => <RosterActivityRow key={row.id} row={row} />)
          : receipts
              .slice(0, 4)
              .map((rec) => <ReceiptActivityRow key={rec.id} rec={rec} />)}
      </div>
    </section>
  );
}
