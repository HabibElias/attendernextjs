import type { Metadata } from 'next';
import { AdminPageHeader } from '@/features/admin-console/components/admin-page-header';
import { UserSearch } from '@/features/admin-console/components/user-search';
import { UsersTable } from '@/features/admin-console/components/users-table';
import { loadAdminUsers } from '@/server/dal/admin';
import { getServerProfile } from '@/server/dal/workspace';

export const metadata: Metadata = { title: 'Users — Attender admin' };

const ROLES = new Set(['student', 'teacher', 'admin']);

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; role?: string }>;
}) {
  const params = await searchParams;
  const q = (params.q ?? '').slice(0, 120);
  const role = ROLES.has(params.role ?? '') ? (params.role as string) : '';
  const [users, me] = await Promise.all([
    loadAdminUsers(q, role),
    getServerProfile(),
  ]);
  return (
    <>
      <AdminPageHeader
        title="Users"
        description="Unlock accounts, disable compromised ones, and propose role changes. Role changes take effect only after a second administrator approves."
      />
      <UserSearch q={q} role={role} />
      <UsersTable users={users} selfId={me?.id ?? ''} />
    </>
  );
}
