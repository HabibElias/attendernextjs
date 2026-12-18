'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import type { MfaSetup } from '@/lib/types/security';
import {
  beginMfaSetupAction,
  confirmMfaSetupAction,
} from '../actions/mfa-actions';
import { BackupCodesView } from './backup-codes-view';
import { CodeForm } from './code-form';

function EnrollStep({
  setup,
  onConfirm,
}: {
  setup: MfaSetup;
  onConfirm: (code: string) => Promise<boolean>;
}) {
  return (
    <div className="grid gap-5 md:grid-cols-[auto_1fr] md:items-start">
      {/* eslint-disable-next-line @next/next/no-img-element -- data URL QR */}
      <img
        src={setup.qrDataUrl}
        alt="QR code for your authenticator app"
        width={196}
        height={196}
        className="mx-auto rounded-[var(--radius-sm)] border border-[var(--line)] bg-white p-2"
      />
      <div className="space-y-4">
        <ol className="list-decimal space-y-1 pl-5 text-[14px] text-[var(--ink)]">
          <li>
            Open Google Authenticator, Microsoft Authenticator, or 1Password.
          </li>
          <li>Scan the QR code, or enter the key below manually.</li>
          <li>Type the 6-digit code the app shows to finish.</li>
        </ol>
        <p className="break-all rounded-[var(--radius-sm)] bg-[var(--paper)] px-3 py-2 font-mono text-[13px] text-[var(--ink)]">
          {setup.secret.replace(/(.{4})/g, '$1 ').trim()}
        </p>
        <CodeForm
          label="Code from your app"
          submitLabel="Turn on"
          onSubmit={onConfirm}
        />
      </div>
    </div>
  );
}

/** Three-step enrollment: start → scan and confirm → save backup codes. */
export function MfaSetupFlow({ required }: { required: boolean }) {
  const [setup, setSetup] = useState<MfaSetup | null>(null);
  const [codes, setCodes] = useState<string[] | null>(null);
  const [busy, setBusy] = useState(false);

  async function start() {
    setBusy(true);
    const res = await beginMfaSetupAction();
    setBusy(false);
    if (res.error) return void toast.error(res.error.message);
    setSetup(res.data);
  }

  async function confirm(code: string) {
    const res = await confirmMfaSetupAction({ code });
    if (res.error) {
      toast.error(res.error.message);
      return false;
    }
    setCodes(res.data.codes);
    toast.success('Two-step verification is on.');
    return true;
  }

  if (codes) {
    return (
      <BackupCodesView
        codes={codes}
        onDone={() =>
          window.location.assign(required ? '/admin' : '/account/security')
        }
      />
    );
  }
  if (setup) return <EnrollStep setup={setup} onConfirm={confirm} />;
  return (
    <div className="space-y-3">
      {required ? (
        <p
          role="alert"
          className="rounded-[var(--radius-sm)] bg-[var(--danger-subtle)] px-3 py-2 text-[13px] text-[var(--danger-ink)]"
        >
          Your role requires two-step verification. Admin tools stay locked
          until you finish setup.
        </p>
      ) : null}
      <button
        type="button"
        onClick={start}
        disabled={busy}
        className="button button-primary min-h-[44px] px-5"
      >
        {busy ? 'Preparing…' : 'Set up authenticator app'}
      </button>
    </div>
  );
}
