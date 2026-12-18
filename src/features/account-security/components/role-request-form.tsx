'use client';

import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import type { RoleName } from '@/lib/types/security';
import { requestRoleChangeAction } from '../actions/account-actions';

const ROLES: RoleName[] = ['student', 'teacher', 'admin'];

function useSubmitRequest(onDone: () => void) {
  const [pending, start] = useTransition();
  const submit = (input: { toRole: RoleName; reason: string }) =>
    start(async () => {
      const res = await requestRoleChangeAction(input);
      if (res.error) {
        const field = res.error.details?.fields[0];
        return void toast.error(field?.message ?? res.error.message);
      }
      toast.success('Request sent. A different administrator must approve it.');
      onDone();
    });
  return [pending, submit] as const;
}

export function RoleRequestForm({ currentRole }: { currentRole: string }) {
  const options = ROLES.filter((r) => r !== currentRole);
  const [toRole, setToRole] = useState<RoleName>(options[0]);
  const [reason, setReason] = useState('');
  const [pending, submitRequest] = useSubmitRequest(() => setReason(''));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    submitRequest({ toRole, reason });
  }

  return (
    <form
      onSubmit={submit}
      className="mb-5 grid gap-3 sm:grid-cols-[160px_1fr_auto] sm:items-end"
    >
      <div className="field">
        <label htmlFor="toRole" className="field-label">
          Requested role
        </label>
        <select
          id="toRole"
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
      </div>
      <div className="field">
        <label htmlFor="reason" className="field-label">
          Business reason
        </label>
        <input
          id="reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          maxLength={500}
          placeholder="e.g. Appointed as CS 301 lab instructor"
          className="field-input"
        />
      </div>
      <button
        type="submit"
        disabled={pending || reason.trim().length < 10}
        className="button button-primary min-h-[44px] px-4"
      >
        Request
      </button>
    </form>
  );
}
