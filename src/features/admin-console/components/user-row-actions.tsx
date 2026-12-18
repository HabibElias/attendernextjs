'use client';

import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import type { AdminUser, RoleName } from '@/lib/types/security';
import {
  proposeRoleChangeAction,
  setUserStatusAction,
  unlockUserAction,
} from '../actions/user-actions';
import { UserActionButtons } from './user-action-buttons';
import { UserActionForm, type UserActionMode } from './user-action-form';

type Outcome = {
  error?: { message: string; details?: { fields: { message: string }[] } };
};

function useUserTask(onDone: () => void) {
  const [pending, start] = useTransition();
  const run = (task: () => Promise<Outcome>, ok: string) =>
    start(async () => {
      const res = await task();
      if (res.error) {
        const field = res.error.details?.fields[0];
        return void toast.error(field?.message ?? res.error.message);
      }
      toast.success(ok);
      onDone();
    });
  return { pending, run };
}

function changeTask(
  user: AdminUser,
  mode: UserActionMode,
  input: { reason: string; toRole: RoleName },
) {
  if (mode === 'status') {
    return {
      task: () =>
        setUserStatusAction({
          userId: user.id,
          disabled: !user.disabled,
          reason: input.reason,
        }),
      ok: user.disabled
        ? 'Account enabled.'
        : 'Account disabled and signed out.',
    };
  }
  return {
    task: () =>
      proposeRoleChangeAction({
        targetUserId: user.id,
        toRole: input.toRole,
        reason: input.reason,
      }),
    ok: 'Role change proposed. Another admin must approve it.',
  };
}

export function UserRowActions({
  user,
  selfId,
}: {
  user: AdminUser;
  selfId: string;
}) {
  const [mode, setMode] = useState<UserActionMode | null>(null);
  const { pending, run } = useUserTask(() => setMode(null));

  return (
    <div className="flex flex-col items-stretch gap-2 sm:items-end">
      <UserActionButtons
        user={user}
        isSelf={user.id === selfId}
        pending={pending}
        onUnlock={() =>
          run(() => unlockUserAction(user.id), 'Account unlocked.')
        }
        onToggle={(next) => setMode(mode === next ? null : next)}
      />
      {mode ? (
        <UserActionForm
          key={mode}
          user={user}
          mode={mode}
          pending={pending}
          onSubmit={(input) => {
            const { task, ok } = changeTask(user, mode, input);
            run(task, ok);
          }}
        />
      ) : null}
    </div>
  );
}
