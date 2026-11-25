import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  ArrowLeftStroke,
  CompassDrafting2Stroke,
  Home2Stroke,
  XmarkCircleStroke,
} from '@lineiconshq/free-icons';
import { Brand } from '@/components/ui/brand';
import { PhoneStatusBar } from '@/components/ui/phone-status-bar';
import { ThemeToggle } from '@/components/ui/theme-toggle';

function NotFoundHeader() {
  return (
    <header className="sticky top-3 sm:top-4 z-50 px-4 sm:px-6">
      <div className="relative isolate overflow-hidden landing-nav-shell max-w-[1160px] mx-auto rounded-full px-4 sm:px-6 h-[64px] flex items-center justify-between gap-4">
        <span
          aria-hidden="true"
          className="landing-nav-island backdrop-blur-md pointer-events-none absolute inset-0 -z-10 rounded-full"
        />
        <Brand variant="horizontal" priority />
        <div className="flex items-center gap-2.5">
          <Link
            href="/login"
            className="hidden sm:inline-flex text-[14px] font-semibold text-[var(--ink)] hover:text-[var(--headline-accent)] px-3 py-2 transition-colors duration-150"
          >
            Sign in
          </Link>
          <Link href="/" className="landing-btn-outline min-h-[40px] py-2">
            <Lineicons
              icon={Home2Stroke}
              size={15}
              className="text-[var(--headline-accent)]"
            />
            <span>Home</span>
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function NotFoundPhonePreview() {
  return (
    <div className="flex items-end justify-center pt-6 lg:pt-10 px-4">
      <div className="landing-phone-flush w-full max-w-[262px] min-h-[296px] flex flex-col justify-between">
        <PhoneStatusBar compact />

        <div className="px-5 pt-4 pb-8 text-center flex-1 flex flex-col justify-center">
          <div className="w-11 h-11 rounded-full bg-[var(--danger-subtle)] text-[var(--danger)] ring-4 ring-[var(--danger)]/10 flex items-center justify-center mx-auto mb-3">
            <Lineicons icon={XmarkCircleStroke} size={22} />
          </div>
          <span className="inline-flex items-center justify-center rounded-full bg-[var(--danger-subtle)] text-[var(--danger-ink)] text-[11px] font-semibold px-3 py-1 mx-auto mb-2.5">
            Error 404 · Not found
          </span>
          <p className="font-heading text-[16px] font-bold text-[var(--ink)]">
            No matching session
          </p>
          <p className="text-[12px] text-[var(--muted)] mt-1 mb-4">
            Check the link or return to home.
          </p>
          <div className="rounded-xl bg-[var(--phone-card)] border border-[var(--line)] py-2 px-3 text-[11px] font-semibold text-[var(--ink)]">
            Route unavailable
          </div>
        </div>
      </div>
    </div>
  );
}

export function NotFoundView() {
  return (
    <div className="landing-shell min-h-dvh">
      <NotFoundHeader />

      <main className="flex-1 flex items-center py-10 sm:py-16 px-4 sm:px-6">
        <div className="max-w-[1160px] mx-auto w-full rounded-[32px] bg-[var(--landing-navy)] border border-white/15 relative overflow-hidden shadow-[0_24px_56px_-16px_rgba(16,99,158,0.34)] grid grid-cols-1 lg:grid-cols-12 items-end">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 -rotate-45 text-white/[0.07]"
          >
            <Lineicons icon={CompassDrafting2Stroke} size={180} />
          </div>

          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 relative z-10 self-center">
            <span className="inline-flex items-center rounded-full border border-[var(--accent-bright)]/40 bg-[var(--accent)]/15 text-[var(--accent-bright)] px-3.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-[0.09em] mb-6">
              404 · Page not found
            </span>
            <h1 className="font-heading text-[34px] sm:text-[44px] md:text-[50px] font-bold leading-[1.1] tracking-[-0.03em] text-white mb-5">
              We couldn&apos;t find that{' '}
              <span className="landing-accent-italic text-[var(--accent-bright)]">
                classroom
              </span>
            </h1>
            <p className="font-body text-[16px] sm:text-[18px] text-[#DCEEF9] leading-[1.7] max-w-[44ch] mb-9">
              The page you requested may have moved, expired, or been entered
              with a typo. Head back home or sign in to view your classes.
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/"
                className="landing-btn-solid border border-white/25"
              >
                <Lineicons icon={ArrowLeftStroke} size={16} />
                <span>Back to home</span>
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center min-h-[46px] rounded-full bg-[var(--surface)] hover:bg-[var(--primary-subtle)] border border-white/20 font-heading text-[14px] font-semibold px-6 py-3 transition-colors"
              >
                <span className="text-[var(--ink)]">Sign in to class</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative z-10 px-6 sm:px-10">
            <NotFoundPhonePreview />
          </div>
        </div>
      </main>
    </div>
  );
}
