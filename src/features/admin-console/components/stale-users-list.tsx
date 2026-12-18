import { StateMessage } from '@/components/ui/state-message';
import { formatDateTime } from '@/lib/format-date';
import type { AdminUser } from '@/lib/types/security';

export function StaleUsersList(props: {
  users: AdminUser[];
  selected: string[];
  onToggle: (id: string) => void;
}) {
  if (props.users.length === 0) {
    return (
      <StateMessage
        tone="success"
        title="No stale privileged accounts"
        body="Every privileged account has signed in recently."
      />
    );
  }
  return (
    <ul className="divide-y divide-[var(--line)]">
      {props.users.map((u) => (
        <li key={u.id}>
          <label className="flex min-h-[44px] cursor-pointer items-center gap-3 py-2 text-[13px]">
            <input
              type="checkbox"
              checked={props.selected.includes(u.id)}
              onChange={() => props.onToggle(u.id)}
              className="size-4"
            />
            <span className="min-w-0 flex-1 break-all text-[var(--ink)]">
              {u.fullName || u.email} · {u.role}
            </span>
            <span className="text-[var(--muted)]">
              {formatDateTime(u.lastLoginAt)}
            </span>
          </label>
        </li>
      ))}
    </ul>
  );
}
