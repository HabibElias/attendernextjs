import { TonePill } from '@/components/ui/tone-pill';
import { formatDateTime } from '@/lib/format-date';
import type { BackupInfo, RestoreReport } from '@/lib/types/security';

function size(bytes: number) {
  return bytes > 1048576
    ? `${(bytes / 1048576).toFixed(1)} MB`
    : `${Math.ceil(bytes / 1024)} KB`;
}

function RestorePill({ report }: { report?: RestoreReport }) {
  if (!report) return null;
  return (
    <TonePill tone={report.ok ? 'success' : 'danger'}>
      {report.ok
        ? `restore OK · ${report.users} users`
        : `restore failed · ${report.integrity}`}
    </TonePill>
  );
}

export function BackupRow(props: {
  backup: BackupInfo;
  report?: RestoreReport;
  disabled: boolean;
  onTest: (name: string) => void;
}) {
  const { backup: b, report, disabled, onTest } = props;
  return (
    <li className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 space-y-1">
        <p className="break-all font-mono text-[13px] text-[var(--ink)]">
          {b.name}
        </p>
        <p className="text-[12px] text-[var(--muted)]">
          {formatDateTime(b.createdAt)} · {size(b.sizeBytes)} · sha256{' '}
          {b.sha256.slice(0, 12)}…
        </p>
        <div className="flex flex-wrap gap-1.5">
          <TonePill tone={b.offsite ? 'success' : 'warning'}>
            {b.offsite ? 'offsite copy' : 'no offsite copy'}
          </TonePill>
          <RestorePill report={report} />
        </div>
      </div>
      <button
        type="button"
        onClick={() => onTest(b.name)}
        disabled={disabled}
        className="button button-secondary min-h-[40px] px-3"
      >
        Test restore
      </button>
    </li>
  );
}
