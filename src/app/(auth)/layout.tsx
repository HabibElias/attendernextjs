import type { ReactNode } from 'react';
import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowLeftStroke } from '@lineiconshq/free-icons';
import { AuthShowcase } from '@/features/auth/components/auth-showcase';
import { Brand } from '@/components/ui/brand';
import { ThemeToggle } from '@/components/ui/theme-toggle';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-dvh grid lg:grid-cols-12 bg-[var(--surface)]">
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
