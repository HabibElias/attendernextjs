import { Panel } from '@/components/ui/panel';
import type { RoleRequest } from '@/lib/types/security';
import { RoleRequestForm } from './role-request-form';
import { RoleRequestHistory } from './role-request-history';

export function RoleRequestPanel({
  currentRole,
  requests,
}: {
  currentRole: string;
  requests: RoleRequest[];
}) {
  const hasPending = requests.some((r) => r.status === 'pending');
  return (
    <Panel
      title="Role change"
      description={`Current role: ${currentRole || 'none'}. Changes need approval from an administrator other than the requester.`}
    >
      {hasPending ? (
        <p className="mb-4 text-[13px] text-[var(--muted)]">
          You have a pending request. Wait for its review before asking again.
        </p>
      ) : (
        <RoleRequestForm currentRole={currentRole} />
      )}
      <RoleRequestHistory requests={requests} />
    </Panel>
  );
}
