'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { resendVerificationAction } from '../actions/recovery-actions';
import { usePendingEmail } from './use-pending-email';

/** Shown after sign-up: the account stays inactive until the email is verified. */
export function CheckEmailPanel() {
  const email = usePendingEmail();
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  async function resend() {
    if (!email) return;
    setBusy(true);
    const res = await resendVerificationAction({ email });
    setBusy(false);
    if (res.error) return void toast.error(res.error.message);
    toast.success(res.data.message);
    setCooldown(60);
  }

  return (
    <div className="space-y-5">
      <div className="rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--paper)] p-4 text-[14px] leading-relaxed text-[var(--ink)]">
        <p>
          We sent a verification link
          {email ? (
            <>
              {' '}
              to <strong className="break-all">{email}</strong>
            </>
          ) : null}
          . Open it to activate your account. The link expires in 24 hours.
        </p>
        <p className="mt-2 text-[13px] text-[var(--muted)]">
          Local development: the email is printed in the API log and saved to
          logs/dev-outbox.jsonl.
        </p>
      </div>
      <button
        type="button"
        onClick={resend}
        disabled={!email || busy || cooldown > 0}
        className="button button-secondary w-full min-h-[44px]"
      >
        {cooldown > 0 ? `Resend available in ${cooldown}s` : 'Resend email'}
      </button>
      <p className="auth-footer">
        Already verified?{' '}
        <Link href="/login" className="text-link">
          Sign in
        </Link>
      </p>
    </div>
  );
}
