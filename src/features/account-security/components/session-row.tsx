import { TonePill } from '@/components/ui/tone-pill';
import { describeAgent, formatDateTime } from '@/lib/format-date';
import type { AccountSession } from '@/lib/types/security';

export function SessionRow(props: {
  session: AccountSession;
  disabled: boolean;
  onRevoke: (id: string) => void;
}) {
  const { session: s, disabled, onRevoke } = props;
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 py-3">
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-2 font-heading text-[14px] font-semibold text-[var(--ink)]">
          {describeAgent(s.userAgent)}
          {s.current ? <TonePill tone="success">This device</TonePill> : null}
        </p>
        <p className="text-[12px] text-[var(--muted)]">
          {s.ip || 'Unknown IP'} · last active {formatDateTime(s.lastUsedAt)}
        </p>
      </div>
      {s.current ? null : (
        <button
          type="button"
          onClick={() => onRevoke(s.id)}
          disabled={disabled}
          className="button button-secondary min-h-[40px] px-3"
        >
          Sign out
        </button>
      )}
    </li>
  );
}
