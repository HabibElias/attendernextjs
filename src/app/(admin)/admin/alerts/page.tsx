import type { Metadata } from 'next';
import { AdminPageHeader } from '@/features/admin-console/components/admin-page-header';
import { AlertsList } from '@/features/admin-console/components/alerts-list';
import { FilterTabs } from '@/features/admin-console/components/filter-tabs';
import { loadAlerts } from '@/server/dal/admin';

export const metadata: Metadata = { title: 'Security alerts — Attender' };

export default async function AlertsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status: raw } = await searchParams;
  const status = raw === 'acknowledged' || raw === 'all' ? raw : 'open';
  const alerts = await loadAlerts(status === 'all' ? undefined : status);
  return (
    <>
      <AdminPageHeader
        title="Security alerts"
        description="Raised automatically for brute-force bursts, lockouts, token reuse, privilege changes, config drift, and backup or audit failures."
      />
      <FilterTabs
        base="/admin/alerts"
        param="status"
        current={status === 'open' ? '' : status}
        options={[
          { value: '', label: 'Open' },
          { value: 'acknowledged', label: 'Acknowledged' },
          { value: 'all', label: 'All' },
        ]}
      />
      <AlertsList alerts={alerts} />
    </>
  );
}
