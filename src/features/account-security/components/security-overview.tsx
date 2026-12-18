import type { SecurityStatus } from '@/lib/types/security';
import { formatDateTime } from '@/lib/format-date';
import { cn } from '@/lib/utils';

function Tile({
  label,
  value,
  good,
}: {
  label: string;
  value: string;
  good: boolean | null;
}) {
  return (
    <div className="rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] p-4">
      <p className="text-[12px] font-semibold uppercase tracking-wide text-[var(--muted)]">
        {label}
      </p>
      <p
        className={cn(
          'mt-1 font-heading text-[15px] font-semibold',
          good === true && 'text-[var(--success-ink)]',
          good === false && 'text-[var(--danger-ink)]',
          good === null && 'text-[var(--ink)]',
        )}
      >
        {value}
      </p>
    </div>
  );
}

export function SecurityOverview({ status }: { status: SecurityStatus }) {
  return (
    <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
      <Tile
        label="Email"
        value={status.emailVerified ? 'Verified' : 'Not verified'}
        good={status.emailVerified}
      />
      <Tile
        label="Two-step verification"
        value={
          status.mfaEnabled
            ? 'On'
            : status.mfaRequired
              ? 'Required — off'
              : 'Off'
        }
        good={status.mfaEnabled ? true : status.mfaRequired ? false : null}
      />
      <Tile
        label="Password changed"
        value={formatDateTime(status.passwordChangedAt)}
        good={null}
      />
      <Tile
        label="Last sign-in"
        value={formatDateTime(status.lastLoginAt)}
        good={null}
      />
    </div>
  );
}
