import type { Metadata } from 'next';
import { AdminPageHeader } from '@/features/admin-console/components/admin-page-header';
import { AuditFilters } from '@/features/admin-console/components/audit-filters';
import { AuditIntegrityButton } from '@/features/admin-console/components/audit-integrity-button';
import { AuditTable } from '@/features/admin-console/components/audit-table';
import { auditFilterInput } from '@/lib/contracts/admin';
import { loadAuditLogs } from '@/server/dal/admin';

export const metadata: Metadata = { title: 'Audit trail — Attender admin' };

export default async function AuditPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const filter = auditFilterInput.parse(await searchParams);
  const entries = await loadAuditLogs(filter);
  const last = entries.at(-1);
  const older = new URLSearchParams(
    Object.entries({ ...filter, before: last?.id }).filter(([, v]) => v) as [
      string,
      string,
    ][],
  );
  return (
    <>
      <AdminPageHeader
        title="Audit trail"
        description="Append-only, hash-chained record of security events. Details are encrypted at rest and decrypted only for this view."
        action={<AuditIntegrityButton />}
      />
      <AuditFilters {...filter} />
      <AuditTable
        entries={entries}
        olderHref={
          entries.length === 50 && last ? `/admin/audit?${older}` : null
        }
      />
    </>
  );
}
