import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  Bolt2Stroke,
  CalendarDaysStroke,
  Camera1Stroke,
  CheckCircle1Stroke,
  CheckStroke,
  HourglassStroke,
  KeyboardStroke,
  SlidersHorizontalSquare2Stroke,
  StopwatchStroke,
  XmarkCircleStroke,
} from '@lineiconshq/free-icons';
import type { AttendanceChannel, AttendanceStatus } from '@/lib/mock/app-data';
import type { ExcuseStatus } from '@/lib/mock/analytics-data';

export type BadgeKind = AttendanceStatus | ExcuseStatus | 'live' | 'closed';

const BADGE_MAP = {
  present: {
    label: 'Present',
    tone: 'bg-[var(--success-subtle)] text-[var(--success-ink)]',
    icon: CheckStroke,
  },
  approved: {
    label: 'Approved',
    tone: 'bg-[var(--success-subtle)] text-[var(--success-ink)]',
    icon: CheckCircle1Stroke,
  },
  late: {
    label: 'Late',
    tone: 'bg-[var(--warning-subtle)] text-[var(--warning-ink)]',
    icon: StopwatchStroke,
  },
  pending: {
    label: 'Pending',
    tone: 'bg-[var(--warning-subtle)] text-[var(--warning-ink)]',
    icon: HourglassStroke,
  },
  excused: {
    label: 'Excused',
    tone: 'bg-[var(--primary-subtle)] text-[var(--primary)]',
    icon: CalendarDaysStroke,
  },
  absent: {
    label: 'Absent',
    tone: 'bg-[var(--danger-subtle)] text-[var(--danger-ink)]',
    icon: XmarkCircleStroke,
  },
  rejected: {
    label: 'Rejected',
    tone: 'bg-[var(--danger-subtle)] text-[var(--danger-ink)]',
    icon: XmarkCircleStroke,
  },
  live: {
    label: 'Live Session',
    tone: 'bg-[var(--success-subtle)] text-[var(--success-ink)]',
    icon: Bolt2Stroke,
  },
  closed: {
    label: 'Closed',
    tone: 'bg-[var(--paper)] text-[var(--muted)] border border-[var(--line)]',
    icon: XmarkCircleStroke,
  },
} as const;

export const CHANNEL_MAP = {
  qr: { label: 'QR Scan', icon: Camera1Stroke },
  code: { label: 'Code Entry', icon: KeyboardStroke },
  override: { label: 'Instructor', icon: SlidersHorizontalSquare2Stroke },
} as const;

export const ATTENDANCE_META: Record<
  AttendanceStatus,
  {
    label: string;
    icon: typeof CheckStroke;
    borderClass: string;
    inkClass: string;
  }
> = {
  present: {
    label: 'Present',
    icon: CheckStroke,
    borderClass: 'border-[var(--success)]/55',
    inkClass: 'text-[var(--success-ink)]',
  },
  late: {
    label: 'Late',
    icon: StopwatchStroke,
    borderClass: 'border-[var(--warning)]/60',
    inkClass: 'text-[var(--warning-ink)]',
  },
  excused: {
    label: 'Excused',
    icon: CalendarDaysStroke,
    borderClass: 'border-[var(--primary)]/50',
    inkClass: 'text-[var(--primary)]',
  },
  absent: {
    label: 'Absent',
    icon: XmarkCircleStroke,
    borderClass: 'border-[var(--danger)]/55',
    inkClass: 'text-[var(--danger-ink)]',
  },
};

export function getChannelLabel(channel?: AttendanceChannel) {
  return CHANNEL_MAP[channel ?? 'code'].label;
}

export function StatusBadge({ kind }: { kind: BadgeKind }) {
  const cfg = BADGE_MAP[kind];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full text-[11px] font-heading font-semibold px-2.5 py-1 whitespace-nowrap ${cfg.tone}`}
    >
      <Lineicons icon={cfg.icon} size={11} strokeWidth={2.2} />
      <span>{cfg.label}</span>
    </span>
  );
}

export function ChannelBadge({ channel }: { channel?: AttendanceChannel }) {
  const cfg = CHANNEL_MAP[channel ?? 'code'];
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--line)] bg-[var(--paper)] text-[var(--muted)] px-2 py-0.5 text-[11px] font-heading font-medium whitespace-nowrap">
      <Lineicons icon={cfg.icon} size={11} />
      <span>{cfg.label}</span>
    </span>
  );
}
