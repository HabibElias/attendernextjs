import { StateMessage } from '@/components/ui/state-message';
import { TonePill } from '@/components/ui/tone-pill';
import { formatDateTime } from '@/lib/format-date';
import type { AdminUser } from '@/lib/types/security';
import { UserRowActions } from './user-row-actions';

function UserFlags({ user }: { user: AdminUser }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <TonePill tone={user.role === 'admin' ? 'info' : 'neutral'}>
        {user.role || 'no role'}
      </TonePill>
      {user.disabled ? <TonePill tone="danger">disabled</TonePill> : null}
      {user.locked ? <TonePill tone="warning">locked</TonePill> : null}
      {user.mfaEnabled ? <TonePill tone="success">MFA</TonePill> : null}
      {user.emailVerified ? null : (
        <TonePill tone="warning">unverified</TonePill>
      )}
    </div>
  );
}

export function UsersTable({
  users,
  selfId,
}: {
  users: AdminUser[];
  selfId: string;
}) {
  if (users.length === 0) {
    return (
      <StateMessage
        title="No matching users"
        body="Try a different name, email, or role filter."
      />
    );
  }
  return (
    <ul className="divide-y divide-[var(--line)] rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)]">
      {users.map((u) => (
        <li
          key={u.id}
          className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between"
        >
          <div className="min-w-0 space-y-1.5">
            <p className="font-heading text-[14px] font-semibold text-[var(--ink)]">
              {u.fullName || 'Unnamed user'}
              {u.id === selfId ? (
                <span className="ml-2 text-[12px] font-normal text-[var(--muted)]">
                  (you)
                </span>
              ) : null}
            </p>
            <p className="break-all text-[13px] text-[var(--muted)]">
              {u.email}
            </p>
            <UserFlags user={u} />
            <p className="text-[12px] text-[var(--muted)]">
              Last sign-in {formatDateTime(u.lastLoginAt)}
            </p>
          </div>
          <UserRowActions user={u} selfId={selfId} />
        </li>
      ))}
    </ul>
  );
}
