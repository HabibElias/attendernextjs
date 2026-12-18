import Link from 'next/link';
import type { ReactNode } from 'react';
import { Brand } from '@/components/ui/brand';
import { ConsoleNav, type ConsoleLink } from './console-nav';

/** Minimal shell for account settings and the admin console. */
export function ConsoleShell({
  title,
  links,
  userLabel,
  children,
}: {
  title: string;
  links: ConsoleLink[];
  userLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-[var(--paper)]">
      <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Brand href={links[0]?.href ?? '/'} />
            <span className="hidden rounded-full bg-[var(--primary-subtle)] px-2.5 py-1 text-[12px] font-semibold text-[var(--primary)] min-[420px]:inline">
              {title}
            </span>
          </div>
          <div className="flex items-center gap-3 text-[13px]">
            <span className="hidden max-w-[220px] truncate text-[var(--muted)] sm:inline">
              {userLabel}
            </span>
            <Link
              href="/signout"
              className="button button-secondary min-h-[40px] px-3"
            >
              Sign out
            </Link>
          </div>
        </div>
        <ConsoleNav links={links} />
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}
