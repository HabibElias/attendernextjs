import type { Metadata } from 'next';
import { AdminPageHeader } from '@/features/admin-console/components/admin-page-header';
import { OverviewView } from '@/features/admin-console/components/overview-view';
import { loadAdminOverview } from '@/server/dal/admin';

export const metadata: Metadata = { title: 'Security admin — Attender' };

export default async function AdminOverviewPage() {
  const data = await loadAdminOverview();
  return (
    <>
      <AdminPageHeader
        title="Security overview"
        description="Alerts, pending approvals, access reviews, audit integrity, and backup health at a glance."
      />
      <OverviewView data={data} />
    </>
  );
}
