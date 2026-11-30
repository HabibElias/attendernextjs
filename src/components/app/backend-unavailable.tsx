'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  ExitStroke,
  RefreshCircle1ClockwiseStroke,
} from '@lineiconshq/free-icons';

export function BackendUnavailable() {
  const router = useRouter();

  return (
    <main className="min-h-dvh bg-[var(--paper)] flex items-center justify-center p-6">
      <section className="app-card max-w-md w-full p-6 sm:p-8 space-y-4 text-center">
        <h1 className="font-heading text-[22px] font-bold text-[var(--ink)]">
          Backend Service Offline
        </h1>
        <p className="text-[14px] text-[var(--muted)] leading-relaxed">
          Attender could not reach the Go API service. Start{' '}
          <code className="text-[var(--ink)] font-semibold">
            attendergolang
          </code>{' '}
          and retry, or sign out cleanly.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
          <button
            type="button"
            onClick={() => router.refresh()}
            className="button button-primary min-h-[44px] px-4 py-2 text-[13.5px]"
          >
            <Lineicons icon={RefreshCircle1ClockwiseStroke} size={15} />
            <span>Retry Connection</span>
          </button>
          <Link
            href="/signout"
            className="button button-secondary min-h-[44px] px-4 py-2 text-[13.5px]"
          >
            <Lineicons icon={ExitStroke} size={15} />
            <span>Sign Out</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
