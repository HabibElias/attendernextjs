import { Panel } from '@/components/ui/panel';
import type { AccountSecurityData } from '@/lib/types/security';
import { ChangePasswordForm } from './change-password-form';
import { MfaManage } from './mfa-manage';
import { MfaSetupFlow } from './mfa-setup-flow';
import { RoleRequestPanel } from './role-request-panel';
import { SecurityOverview } from './security-overview';
import { SessionsPanel } from './sessions-panel';

export function AccountSecurityView({ data }: { data: AccountSecurityData }) {
  const { status, profile } = data;
  return (
    <div className="flex flex-col gap-6">
      <SecurityOverview status={status} />
      <Panel
        title="Two-step verification"
        description="Adds a time-based code from an authenticator app after your password."
      >
        {status.mfaEnabled ? (
          <MfaManage
            remaining={status.backupCodesRemaining}
            required={status.mfaRequired}
          />
        ) : (
          <MfaSetupFlow required={status.mfaRequired} />
        )}
      </Panel>
      <ChangePasswordForm />
      <SessionsPanel sessions={data.sessions} />
      <RoleRequestPanel
        currentRole={profile.role ?? ''}
        requests={data.roleRequests}
      />
    </div>
  );
}
