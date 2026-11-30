'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';
import { clearMockRole } from '@/lib/mock/role-store';
import { logoutAction } from '../actions/auth-actions';

export function SignoutCard() {
  const router = useRouter();
  const [done, setDone] = useState(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    clearMockRole();
    startTransition(async () => {
      await logoutAction();
      setDone(true);
      router.replace('/login');
    });
  }, [router]);

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <span className="inline-block rounded-full bg-[var(--primary-subtle)] text-[var(--primary)] px-2.5 py-0.5 text-[11px] font-heading font-semibold">
          Session Security
        </span>
        <h1 className="font-heading text-[24px] font-bold tracking-tight text-[var(--ink)]">
          {done ? 'Signed out safely' : 'Signing out…'}
        </h1>
        <p className="text-[14px] text-[var(--muted)] leading-relaxed">
          {isPending || !done
            ? 'Clearing your session tokens and closing active workspace cookies.'
            : 'Your authentication cookies have been cleared.'}
        </p>
      </div>

      <div className="pt-2 flex flex-wrap gap-2.5">
        <Link href="/login" className="landing-btn-solid flex-1 min-w-[160px]">
          Go to Sign In
        </Link>
        <Link
          href="/"
          className="button button-secondary min-h-[44px] px-4 py-2 text-[13.5px]"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
