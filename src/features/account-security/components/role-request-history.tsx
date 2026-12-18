import { TonePill } from '@/components/ui/tone-pill';
import { formatDateTime } from '@/lib/format-date';
import type { RoleRequest } from '@/lib/types/security';

const TONE = {
  pending: 'warning',
  approved: 'success',
  rejected: 'danger',
} as const;

export function RoleRequestHistory({ requests }: { requests: RoleRequest[] }) {
  if (requests.length === 0) {
    return (
      <p className="text-[13px] text-[var(--muted)]">
        No role change requests yet.
      </p>
    );
  }
  return (
    <ul className="divide-y divide-[var(--line)]">
      {requests.map((r) => (
        <li
          key={r.id}
          className="flex flex-wrap items-center justify-between gap-2 py-3 text-[13px]"
        >
          <span className="text-[var(--ink)]">
            {r.fromRole || 'none'} → <strong>{r.toRole}</strong> ·{' '}
            {formatDateTime(r.createdAt)}
            {r.reviewNote ? (
              <span className="text-[var(--muted)]"> · “{r.reviewNote}”</span>
            ) : null}
          </span>
          <TonePill tone={TONE[r.status]}>{r.status}</TonePill>
        </li>
      ))}
    </ul>
  );
}
