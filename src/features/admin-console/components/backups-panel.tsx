'use client';

import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { StateMessage } from '@/components/ui/state-message';
import type { BackupInfo, RestoreReport } from '@/lib/types/security';
import {
  createBackupAction,
  testRestoreAction,
} from '../actions/governance-actions';
import { BackupRow } from './backup-row';

export function BackupsPanel({ backups }: { backups: BackupInfo[] }) {
  const [reports, setReports] = useState<Record<string, RestoreReport>>({});
  const [pending, start] = useTransition();

  const create = () =>
    start(async () => {
      const res = await createBackupAction();
      if (res.error) return void toast.error(res.error.message);
      toast.success(`Backup ${res.data.name} created.`);
    });

  const test = (name: string) =>
    start(async () => {
      const res = await testRestoreAction(name);
      if (res.error) return void toast.error(res.error.message);
      setReports((r) => ({ ...r, [name]: res.data }));
    });

  return (
    <div className="flex flex-col gap-4">
      <div>
        <button
          type="button"
          onClick={create}
          disabled={pending}
          className="button button-primary min-h-[44px] px-5"
        >
          {pending ? 'Working…' : 'Create backup now'}
        </button>
      </div>
      {backups.length === 0 ? (
        <StateMessage
          tone="warning"
          title="No backups yet"
          body="Create the first encrypted backup. Scheduled backups also appear here."
        />
      ) : (
        <ul className="divide-y divide-[var(--line)] rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)]">
          {backups.map((b) => (
            <BackupRow
              key={b.name}
              backup={b}
              report={reports[b.name]}
              disabled={pending}
              onTest={test}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
