'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export interface ConsoleLink {
  href: string;
  label: string;
}

export function ConsoleNav({ links }: { links: ConsoleLink[] }) {
  const pathname = usePathname();
  if (links.length < 2) return null;
  return (
    <nav
      aria-label="Console"
      className="mx-auto max-w-6xl overflow-x-auto px-4 sm:px-6"
    >
      <ul className="flex gap-1">
        {links.map((link) => {
          const active =
            pathname === link.href ||
            (link.href !== links[0].href && pathname.startsWith(link.href));
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-[44px] items-center whitespace-nowrap border-b-2 px-3 text-[13px] font-semibold transition-colors',
                  active
                    ? 'border-[var(--primary)] text-[var(--primary)]'
                    : 'border-transparent text-[var(--muted)] hover:text-[var(--ink)]',
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
