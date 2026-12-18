'use client';

import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { Panel } from '@/components/ui/panel';
import type { AccessReviewReport } from '@/lib/types/security';
import { completeAccessReviewAction } from '../actions/governance-actions';
import { ReviewSummary } from './review-summary';
import { StaleUsersList } from './stale-users-list';

async function saveReview(
  input: { notes: string; revokeUserIds: string[] },
  onDone: () => void,
) {
  const res = await completeAccessReviewAction(input);
  if (res.error) return void toast.error(res.error.message);
  toast.success('Access review recorded.');
  onDone();
}

export function AccessReviewForm({ report }: { report: AccessReviewReport }) {
  const [revoke, setRevoke] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [pending, start] = useTransition();

  const toggle = (id: string) =>
    setRevoke((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );

  const reset = () => {
    setRevoke([]);
    setNotes('');
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    start(() => saveReview({ notes, revokeUserIds: revoke }, reset));
  };

  return (
    <div className="flex flex-col gap-6">
      <ReviewSummary report={report} />
      <Panel
        title="Stale privileged accounts"
        description={`Teachers and admins with no sign-in for ${report.staleAfterDays} days. Select accounts whose access should be revoked (disabled).`}
      >
        <StaleUsersList
          users={report.staleUsers ?? []}
          selected={revoke}
          onToggle={toggle}
        />
      </Panel>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <label htmlFor="review-notes" className="field-label">
          Reviewer notes
        </label>
        <textarea
          id="review-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={4}
          maxLength={2000}
          placeholder="Scope, findings, and decisions for this quarter's review"
          className="field-input"
        />
        <div>
          <button
            type="submit"
            disabled={pending || notes.trim().length < 5}
            className="button button-primary min-h-[44px] px-5"
          >
            {revoke.length > 0
              ? `Complete review and revoke ${revoke.length}`
              : 'Complete review'}
          </button>
        </div>
      </form>
    </div>
  );
}
