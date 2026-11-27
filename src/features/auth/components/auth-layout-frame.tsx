'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowLeftStroke } from '@lineiconshq/free-icons';
import { Brand } from '@/components/ui/brand';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { AuthShowcase } from './auth-showcase';

function OnboardingShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-dvh auth-main flex flex-col justify-between px-4 sm:px-8 py-4 sm:py-6">
      <header className="w-full max-w-[980px] mx-auto relative isolate overflow-hidden landing-nav-shell rounded-full px-4 sm:px-5 h-[58px] flex items-center justify-between gap-3">
        <span
          aria-hidden="true"
          className="landing-nav-island backdrop-blur-md pointer-events-none absolute inset-0 -z-10 rounded-full"
        />
        <Brand variant="horizontal" priority />
        <div className="flex items-center gap-2 sm:gap-2.5">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 min-h-[40px] px-2.5 sm:px-3 rounded-full text-[13px] font-heading font-semibold text-[var(--ink)] hover:text-[var(--headline-accent)] transition-colors"
          >
            <Lineicons icon={ArrowLeftStroke} size={14} />
            <span className="hidden sm:inline">Back to Sign In</span>
            <span className="sm:hidden">Sign In</span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <div className="w-full max-w-[980px] mx-auto my-auto py-5 sm:py-8">
        {children}
      </div>

      <p className="text-center text-[12px] text-[var(--muted)] pt-2">
        Attender Classroom Attendance · Guided Workspace Setup
      </p>
    </main>
  );
}

function SplitAuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-dvh grid lg:grid-cols-12 auth-main">
      <AuthShowcase />
      <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-6 sm:py-10">
        <div className="lg:hidden relative isolate overflow-hidden landing-nav-shell rounded-full px-4 h-[58px] flex items-center justify-between gap-2 mb-8">
          <span
            aria-hidden="true"
            className="landing-nav-island backdrop-blur-md pointer-events-none absolute inset-0 -z-10 rounded-full"
          />
          <Brand variant="horizontal" priority />
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[13px] font-heading font-semibold text-[var(--ink)] hover:text-[var(--headline-accent)] transition-colors px-2 py-1"
            >
              <Lineicons icon={ArrowLeftStroke} size={14} />
              <span>Home</span>
            </Link>
            <ThemeToggle />
          </div>
        </div>

        <div className="hidden lg:flex items-center justify-end gap-2.5 mb-4">
          <Link
            href="/"
            className="landing-btn-outline min-h-[40px] py-2 text-[13px]"
          >
            <Lineicons icon={ArrowLeftStroke} size={14} />
            <span>Back to home</span>
          </Link>
          <ThemeToggle />
        </div>

        <div className="my-auto py-4">{children}</div>

        <p className="text-center text-[12px] text-[var(--muted)] mt-6">
          Attender Classroom Attendance · Secure Access
        </p>
      </div>
    </main>
  );
}

export function AuthLayoutFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/onboarding')) {
    return <OnboardingShell>{children}</OnboardingShell>;
  }
  return <SplitAuthShell>{children}</SplitAuthShell>;
}
