'use client';

import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { reviewRoleRequestAction } from '../actions/governance-actions';

export function ReviewControls({ requestId }: { requestId: string }) {
  const [note, setNote] = useState('');
  const [pending, start] = useTransition();

  const decide = (decision: 'approve' | 'reject') =>
    start(async () => {
      const res = await reviewRoleRequestAction({ requestId, decision, note });
      if (res.error) return void toast.error(res.error.message);
      toast.success(
        decision === 'approve'
          ? 'Role change approved; the user was signed out.'
          : 'Request rejected.',
      );
    });

  return (
    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
      <input
        aria-label="Review note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        maxLength={500}
        placeholder="Note (optional)"
        className="field-input flex-1"
      />
      <button
        type="button"
        disabled={pending}
        onClick={() => decide('approve')}
        className="button button-primary min-h-[40px] px-4"
      >
        Approve
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => decide('reject')}
        className="button button-secondary min-h-[40px] px-4"
      >
        Reject
      </button>
    </div>
  );
}
