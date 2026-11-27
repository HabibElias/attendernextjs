'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ExitStroke } from '@lineiconshq/free-icons';
import { clearMockRole } from '@/lib/mock/role-store';

export function SignoutCard() {
  const router = useRouter();

  useEffect(() => {
    clearMockRole();
    const timer = window.setTimeout(() => {
      router.replace('/login');
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [router]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="auth-card mx-auto text-center space-y-5"
    >
      <div className="relative mx-auto w-14 h-14 flex items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-2 border-[var(--line)] border-t-[var(--primary)] animate-spin"
        />
        <span className="text-[var(--primary)]">
          <Lineicons icon={ExitStroke} size={20} />
        </span>
      </div>

      <div className="space-y-2">
        <h1 className="font-heading font-bold text-[26px] sm:text-[30px] leading-tight tracking-[-0.02em] text-[var(--ink)]">
          Signing out...
        </h1>
        <p className="font-body text-[15px] text-[var(--muted)] leading-relaxed">
          Ending your active session and returning you to sign in.
        </p>
      </div>

      <div className="pt-1">
        <Link href="/login" className="text-link text-[13.5px]">
          Continue to Sign In
        </Link>
      </div>
    </div>
  );
}
