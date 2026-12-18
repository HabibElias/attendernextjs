import { TonePill } from '@/components/ui/tone-pill';
import { formatDateTime } from '@/lib/format-date';
import type { SecurityAlert } from '@/lib/types/security';

const SEVERITY_TONE = {
  critical: 'danger',
  high: 'danger',
  medium: 'warning',
} as const;

function meta(a: SecurityAlert) {
  return [
    formatDateTime(a.createdAt),
    a.routedTo ? `routed to ${a.routedTo}` : '',
    a.ackAt ? `acknowledged ${formatDateTime(a.ackAt)}` : '',
  ]
    .filter(Boolean)
    .join(' · ');
}

export function AlertCard(props: {
  alert: SecurityAlert;
  disabled: boolean;
  onAck: (id: string) => void;
}) {
  const { alert: a, disabled, onAck } = props;
  return (
    <li className="flex flex-wrap items-start justify-between gap-3 rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-4">
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <TonePill tone={SEVERITY_TONE[a.severity]}>{a.severity}</TonePill>
          <span className="font-mono text-[12px] text-[var(--muted)]">
            {a.type}
          </span>
        </div>
        <p className="text-[14px] font-semibold text-[var(--ink)]">
          {a.message}
        </p>
        <p className="text-[12px] text-[var(--muted)]">{meta(a)}</p>
      </div>
      {a.status === 'open' ? (
        <button
          type="button"
          disabled={disabled}
          onClick={() => onAck(a.id)}
          className="button button-secondary min-h-[40px] px-3"
        >
          Acknowledge
        </button>
      ) : (
        <TonePill tone="neutral">acknowledged</TonePill>
      )}
    </li>
  );
}
