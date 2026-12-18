import type { Metadata } from 'next';
import { StateMessage } from '@/components/ui/state-message';
import { AdminPageHeader } from '@/features/admin-console/components/admin-page-header';
import { RoleMatrix } from '@/features/admin-console/components/role-matrix';
import { RoleRequestReview } from '@/features/admin-console/components/role-request-review';
import { loadRoleAdmin } from '@/server/dal/admin';
import { getServerProfile } from '@/server/dal/workspace';

export const metadata: Metadata = {
  title: 'Roles & approvals — Attender admin',
};

export default async function RolesPage() {
  const [{ requests, matrix }, me] = await Promise.all([
    loadRoleAdmin(),
    getServerProfile(),
  ]);
  const self = { id: me?.id ?? '', email: me?.email ?? '' };
  return (
    <>
      <AdminPageHeader
        title="Roles & approvals"
        description="Every privilege change is requested, justified, and approved by a different administrator. Decisions are audit-logged."
      />
      <section className="mb-6">
        <h2 className="mb-3 font-heading text-[16px] font-semibold text-[var(--ink)]">
          Requests
        </h2>
        {requests.length === 0 ? (
          <StateMessage
            title="No role change requests"
            body="Requests from users and administrators appear here for review."
          />
        ) : (
          <ul className="flex flex-col gap-3">
            {requests.map((r) => (
              <RoleRequestReview key={r.id} request={r} self={self} />
            ))}
          </ul>
        )}
      </section>
      <RoleMatrix matrix={matrix} />
    </>
  );
}
