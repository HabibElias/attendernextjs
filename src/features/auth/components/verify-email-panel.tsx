'use client';

import Link from 'next/link';
import { useState } from 'react';
import { StateMessage } from '@/components/ui/state-message';
import { verifyEmailAction } from '../actions/recovery-actions';

type Status = 'idle' | 'working' | 'done' | 'failed';

/**
 * Verification needs an explicit click (POST), so mail scanners that prefetch
 * links cannot consume the single-use token.
 */
export function VerifyEmailPanel({ token }: { token: string | null }) {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  if (!token) {
    return (
      <StateMessage
        tone="danger"
        role="alert"
        title="Verification link is incomplete"
        body="Open the full link from your email, or request a new one from the sign-in page."
      />
    );
  }

  async function confirm() {
    setStatus('working');
    const res = await verifyEmailAction({ token });
    setStatus(res.error ? 'failed' : 'done');
    setMessage(res.error ? res.error.message : res.data.message);
  }

  if (status === 'done' || status === 'failed') {
    const ok = status === 'done';
    return (
      <StateMessage
        tone={ok ? 'success' : 'danger'}
        role={ok ? 'status' : 'alert'}
        title={ok ? 'Email verified' : 'Could not verify email'}
        body={message}
        action={
          <Link
            href={ok ? '/login' : '/check-email'}
            className="button button-primary min-h-[44px] px-5"
          >
            {ok ? 'Continue to sign in' : 'Request a new link'}
          </Link>
        }
      />
    );
  }

  return (
    <button
      type="button"
      onClick={confirm}
      disabled={status === 'working'}
      className="landing-btn-solid w-full"
    >
      {status === 'working' ? 'Verifying…' : 'Confirm my email address'}
    </button>
  );
}
