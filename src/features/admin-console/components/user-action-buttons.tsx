import type { AdminUser } from '@/lib/types/security';
import type { UserActionMode } from './user-action-form';

const SMALL = 'button button-secondary min-h-[36px] px-3 text-[12px]';

export function UserActionButtons(props: {
  user: AdminUser;
  isSelf: boolean;
  pending: boolean;
  onUnlock: () => void;
  onToggle: (mode: UserActionMode) => void;
}) {
  const { user, isSelf, pending, onUnlock, onToggle } = props;
  return (
    <div className="flex flex-wrap gap-2">
      {user.locked ? (
        <button
          type="button"
          disabled={pending}
          onClick={onUnlock}
          className={SMALL}
        >
          Unlock
        </button>
      ) : null}
      {isSelf ? null : (
        <>
          <button
            type="button"
            onClick={() => onToggle('status')}
            className={SMALL}
          >
            {user.disabled ? 'Enable' : 'Disable'}
          </button>
          <button
            type="button"
            onClick={() => onToggle('role')}
            className={SMALL}
          >
            Change role
          </button>
        </>
      )}
    </div>
  );
}
