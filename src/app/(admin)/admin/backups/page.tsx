import type { Metadata } from 'next';
import { AdminPageHeader } from '@/features/admin-console/components/admin-page-header';
import { BackupsPanel } from '@/features/admin-console/components/backups-panel';
import { loadBackups } from '@/server/dal/admin';

export const metadata: Metadata = { title: 'Backups — Attender admin' };

export default async function BackupsPage() {
  const backups = await loadBackups();
  return (
    <>
      <AdminPageHeader
        title="Backups"
        description="AES-256-GCM encrypted snapshots, written read-only to primary and offsite storage. Test restores run in an isolated temporary database."
      />
      <BackupsPanel backups={backups} />
    </>
  );
}
