import { MetricSummaryCard } from '@/components/ui/charts/metric-summary-card';
import type { ExcuseRequestItem } from '@/lib/mock/analytics-data';

export function countExcuseCategory(requests: ExcuseRequestItem[]) {
  const by = { medical: 0, academic: 0, personal: 0, other: 0 };
  for (const r of requests) by[r.category] += 1;
  return [
    { label: 'Medical Leave', value: by.medical, color: 'var(--primary)' },
    { label: 'Academic Conflict', value: by.academic, color: 'var(--success)' },
    {
      label: 'Personal Emergency',
      value: by.personal,
      color: 'var(--warning)',
    },
    { label: 'Other', value: by.other, color: 'var(--muted)' },
  ];
}

export function RequestsSummaryGrid({
  requests,
}: {
  requests: ExcuseRequestItem[];
}) {
  const pending = requests.filter((r) => r.status === 'pending').length;
  const approved = requests.filter((r) => r.status === 'approved').length;
  const rejected = requests.filter((r) => r.status === 'rejected').length;

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
      <MetricSummaryCard
        label="Total Notices"
        value={String(requests.length)}
        note="Spring term submissions"
        tone="primary"
      />
      <MetricSummaryCard
        label="Pending Review"
        value={String(pending)}
        note="Awaiting review"
        tone={pending > 0 ? 'warning' : 'default'}
      />
      <MetricSummaryCard
        label="Approved"
        value={String(approved)}
        note="Excused in roster"
        tone="success"
      />
      <MetricSummaryCard
        label="Declined"
        value={String(rejected)}
        note="Not approved"
      />
    </section>
  );
}

export function UndoNoticeBanner({
  studentName,
  onUndo,
  onDismiss,
}: {
  studentName: string;
  onUndo?: () => void;
  onDismiss: () => void;
}) {
  return (
    <div
      role="status"
      className="app-card px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[13px]"
    >
      <span>
        Updated excuse status for <strong>{studentName}</strong>.
      </span>
      <div className="flex items-center gap-2">
        {onUndo ? (
          <button
            type="button"
            onClick={onUndo}
            className="min-h-[44px] px-3 rounded-lg border border-[var(--line)] bg-[var(--paper)] text-[12px] font-heading font-semibold text-[var(--primary)]"
          >
            Undo
          </button>
        ) : null}
        <button
          type="button"
          onClick={onDismiss}
          className="min-h-[44px] px-3 rounded-lg text-[12px] font-heading font-medium text-[var(--muted)]"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
