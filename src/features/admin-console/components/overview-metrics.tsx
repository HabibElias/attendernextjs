import Link from 'next/link';
import type { AdminOverview } from '@/lib/types/security';

function Metric(props: {
  label: string;
  value: string;
  href: string;
  alarm: boolean;
}) {
  return (
    <Link
      href={props.href}
      className="rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--primary)]"
    >
      <p className="text-[12px] font-semibold uppercase tracking-wide text-[var(--muted)]">
        {props.label}
      </p>
      <p
        className={`mt-1 font-heading text-[22px] font-bold ${props.alarm ? 'text-[var(--danger-ink)]' : 'text-[var(--ink)]'}`}
      >
        {props.value}
      </p>
    </Link>
  );
}

export function OverviewMetrics({ data }: { data: AdminOverview }) {
  const alerts = data.openAlerts?.length ?? 0;
  const pending = data.pendingRoleRequests?.length ?? 0;
  const overdue = Boolean(data.accessReview?.overdue);
  const intact = Boolean(data.auditIntegrity?.valid);
  return (
    <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
      <Metric
        label="Open alerts"
        value={String(alerts)}
        href="/admin/alerts"
        alarm={alerts > 0}
      />
      <Metric
        label="Pending role requests"
        value={String(pending)}
        href="/admin/roles"
        alarm={pending > 0}
      />
      <Metric
        label="Access review"
        value={overdue ? 'Overdue' : 'On schedule'}
        href="/admin/access-review"
        alarm={overdue}
      />
      <Metric
        label="Audit chain"
        value={intact ? 'Intact' : 'Broken'}
        href="/admin/audit"
        alarm={!intact}
      />
    </div>
  );
}
