'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { regenerateBackupCodesAction } from '../actions/mfa-actions';
import { BackupCodesView } from './backup-codes-view';
import { CodeForm } from './code-form';
import { MfaDisableForm } from './mfa-disable-form';

function SubHeading({ children }: { children: string }) {
  return (
    <h3 className="mb-2 font-heading text-[14px] font-semibold text-[var(--ink)]">
      {children}
    </h3>
  );
}

/** Manage an enabled factor: rotate backup codes or turn verification off. */
export function MfaManage({
  remaining,
  required,
}: {
  remaining: number;
  required: boolean;
}) {
  const [codes, setCodes] = useState<string[] | null>(null);

  async function regenerate(code: string) {
    const res = await regenerateBackupCodesAction({ code });
    if (res.error) {
      toast.error(res.error.message);
      return false;
    }
    setCodes(res.data.codes);
    return true;
  }

  if (codes) {
    return <BackupCodesView codes={codes} onDone={() => setCodes(null)} />;
  }
  const low = remaining <= 3;
  return (
    <div className="space-y-6">
      <p className="text-[14px] text-[var(--ink)]">
        Authenticator app is active.{' '}
        <span
          className={
            low
              ? 'font-semibold text-[var(--danger-ink)]'
              : 'text-[var(--muted)]'
          }
        >
          {remaining} backup code{remaining === 1 ? '' : 's'} left.
        </span>
      </p>
      <div>
        <SubHeading>New backup codes</SubHeading>
        <CodeForm
          label="Current authenticator code"
          submitLabel="Generate codes"
          onSubmit={regenerate}
        />
      </div>
      {required ? (
        <p className="text-[13px] text-[var(--muted)]">
          Your role requires two-step verification, so it cannot be turned off.
        </p>
      ) : (
        <div>
          <SubHeading>Turn off</SubHeading>
          <MfaDisableForm />
        </div>
      )}
    </div>
  );
}
