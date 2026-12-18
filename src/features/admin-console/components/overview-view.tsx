import { Panel } from '@/components/ui/panel';
import { StateMessage } from '@/components/ui/state-message';
import { TonePill } from '@/components/ui/tone-pill';
import { formatDateTime } from '@/lib/format-date';
import type {
  AdminOverview,
  BackupInfo,
  SecurityAlert,
} from '@/lib/types/security';
import { OverviewMetrics } from './overview-metrics';

function LatestAlerts({ alerts }: { alerts: SecurityAlert[] }) {
  if (alerts.length === 0) {
    return (
      <StateMessage
        tone="success"
        title="No open alerts"
        body="Failed-login bursts, lockouts, privilege changes, and config drift appear here."
      />
    );
  }
  return (
    <ul className="divide-y divide-[var(--line)]">
      {alerts.slice(0, 5).map((a) => (
        <li
          key={a.id}
          className="flex flex-wrap items-center justify-between gap-2 py-3 text-[13px]"
        >
          <span className="min-w-0 text-[var(--ink)]">{a.message}</span>
          <span className="flex items-center gap-2">
            <TonePill tone={a.severity === 'medium' ? 'warning' : 'danger'}>
              {a.severity}
            </TonePill>
            <span className="text-[var(--muted)]">
              {formatDateTime(a.createdAt)}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function LastBackup({ backup }: { backup?: BackupInfo }) {
  if (!backup) {
    return (
      <StateMessage
        tone="warning"
        title="No backups yet"
        body="Create the first backup from the Backups page."
      />
    );
  }
  return (
    <p className="text-[14px] text-[var(--ink)]">
      Last backup <strong className="break-all">{backup.name}</strong> ·{' '}
      {formatDateTime(backup.createdAt)} ·{' '}
      {backup.offsite ? 'offsite copy present' : 'offsite copy missing'}
    </p>
  );
}

export function OverviewView({ data }: { data: AdminOverview }) {
  return (
    <div className="flex flex-col gap-6">
      <OverviewMetrics data={data} />
      <Panel
        title="Latest alerts"
        description="Routed to the security team; acknowledge after triage."
      >
        <LatestAlerts alerts={data.openAlerts ?? []} />
      </Panel>
      <Panel
        title="Backups"
        description="Encrypted snapshots with an offsite copy; restore-tested on schedule."
      >
        <LastBackup backup={data.backups?.[0]} />
      </Panel>
    </div>
  );
}
