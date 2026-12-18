'use client';

import { useState } from 'react';
import type { AdminUser, RoleName } from '@/lib/types/security';

export type UserActionMode = 'status' | 'role';

const ROLES: RoleName[] = ['student', 'teacher', 'admin'];

function submitLabel(mode: UserActionMode, disabled: boolean) {
  if (mode === 'role') return 'Submit for approval';
  return disabled ? 'Enable account' : 'Disable account';
}

/** Collects the justification (and new role) for a status or role change. */
export function UserActionForm(props: {
  user: AdminUser;
  mode: UserActionMode;
  pending: boolean;
  onSubmit: (input: { reason: string; toRole: RoleName }) => void;
}) {
  const { user, mode, pending, onSubmit } = props;
  const options = ROLES.filter((r) => r !== user.role);
  const [toRole, setToRole] = useState<RoleName>(options[0]);
  const [reason, setReason] = useState('');
  const minLength = mode === 'role' ? 10 : 5;
  const danger = mode === 'status' && !user.disabled;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ reason, toRole });
      }}
      className="flex w-full flex-col gap-2 sm:w-[340px]"
    >
      {mode === 'role' ? (
        <select
          aria-label="New role"
          value={toRole}
          onChange={(e) => setToRole(e.target.value as RoleName)}
          className="field-input"
        >
          {options.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      ) : null}
      <input
        aria-label="Reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Reason (recorded in the audit trail)"
        maxLength={300}
        className="field-input"
      />
      <button
        type="submit"
        disabled={pending || reason.trim().length < minLength}
        className={`button min-h-[40px] px-3 ${danger ? 'button-danger' : 'button-primary'}`}
      >
        {submitLabel(mode, user.disabled)}
      </button>
    </form>
  );
}
