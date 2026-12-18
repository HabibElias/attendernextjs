import { TonePill } from '@/components/ui/tone-pill';
import { formatDateTime } from '@/lib/format-date';
import type { AccessReviewReport } from '@/lib/types/security';

export function ReviewSummary({ report }: { report: AccessReviewReport }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-[14px] text-[var(--ink)]">
      <TonePill tone={report.overdue ? 'danger' : 'success'}>
        {report.overdue ? 'Overdue' : 'On schedule'}
      </TonePill>
      <span>Last review: {formatDateTime(report.lastReviewAt)}</span>
      <span>Next due: {formatDateTime(report.nextReviewDue)}</span>
      <span>Pending role requests: {report.pendingRequests}</span>
    </div>
  );
}
