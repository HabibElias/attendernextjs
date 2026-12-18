'use client';

import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { TonePill } from '@/components/ui/tone-pill';
import type { IntegrityReport } from '@/lib/types/security';
import { verifyAuditChainAction } from '../actions/governance-actions';

export function AuditIntegrityButton() {
  const [report, setReport] = useState<IntegrityReport | null>(null);
  const [pending, start] = useTransition();

  function verify() {
    start(async () => {
      const res = await verifyAuditChainAction();
      if (res.error) return void toast.error(res.error.message);
      setReport(res.data);
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2" aria-live="polite">
      {report ? (
        <TonePill tone={report.valid ? 'success' : 'danger'}>
          {report.valid
            ? `Chain intact · ${report.entries} entries`
            : `Broken at #${report.brokenAtId}: ${report.reason}`}
        </TonePill>
      ) : null}
      <button
        type="button"
        onClick={verify}
        disabled={pending}
        className="button button-secondary min-h-[40px] px-4"
      >
        {pending ? 'Verifying…' : 'Verify integrity'}
      </button>
    </div>
  );
}
