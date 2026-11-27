'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ChevronLeftStroke, ChevronRightStroke } from '@lineiconshq/free-icons';
import { Brand } from '@/components/ui/brand';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { APP_NAV_LINKS } from './app-nav-config';
import { useAppPreview } from './app-preview-context';
import { MobileUserMenu } from './sidebar-user-menu';

function SidebarSeamToggle({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  const label = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-expanded={!collapsed}
      title={label}
      className="hidden md:inline-flex items-center justify-center absolute -left-[22px] top-16 -translate-y-1/2 z-50 w-11 h-11 rounded-full text-[var(--ink)] group focus-visible:outline-none"
    >
      <span
        aria-hidden="true"
        className="w-7 h-7 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] shadow-sm flex items-center justify-center -space-x-1 group-hover:border-[var(--primary)] group-hover:text-[var(--primary)] group-focus-visible:ring-2 group-focus-visible:ring-[var(--primary)] transition-colors"
      >
        <Lineicons
          icon={ChevronLeftStroke}
          size={11}
          strokeWidth={2.2}
          className={collapsed ? 'opacity-40' : 'opacity-100'}
        />
        <Lineicons
          icon={ChevronRightStroke}
          size={11}
          strokeWidth={2.2}
          className={collapsed ? 'opacity-100' : 'opacity-40'}
        />
      </span>
    </button>
  );
}

function resolveSessionCode(
  pathname: string,
  classes: ReturnType<typeof useAppPreview>['classes'],
  session: ReturnType<typeof useAppPreview>['session'],
  pastSessions: ReturnType<typeof useAppPreview>['pastSessions'],
) {
  const past = pastSessions.find((s) => pathname === `/sessions/${s.id}`);
  if (past) return past.courseCode;
  if (pathname === `/sessions/${session.id}`) {
    return classes.find((c) => c.id === session.classId)?.code;
  }
  return undefined;
}

function useBreadcrumbTrail() {
  const pathname = usePathname();
  const { classes, session, pastSessions } = useAppPreview();

  if (pathname.startsWith('/classes/')) {
    const course = classes.find((c) => pathname === `/classes/${c.id}`);
    return {
      parent: { href: '/classes', label: 'Classes' },
      current: course?.code ?? 'Class Details',
    };
  }
  if (pathname.startsWith('/sessions/')) {
    const code = resolveSessionCode(pathname, classes, session, pastSessions);
    return {
      parent: { href: '/sessions', label: 'Live Sessions' },
      current: code ?? 'Session Details',
    };
  }
  const matched = APP_NAV_LINKS.find((item) => item.href === pathname);
  return {
    parent: null,
    current: pathname === '/dashboard' || !matched ? 'Overview' : matched.label,
  };
}

function HeaderBreadcrumbs() {
  const { parent, current } = useBreadcrumbTrail();

  return (
    <nav
      aria-label="Breadcrumb"
      className="hidden md:flex items-center gap-1.5 min-w-0 text-[13px] font-heading"
    >
      <Link
        href="/dashboard"
        className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors whitespace-nowrap"
      >
        Dashboard
      </Link>
      {parent ? (
        <>
          <span aria-hidden="true" className="text-[var(--muted)]">
            /
          </span>
          <Link
            href={parent.href}
            className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            {parent.label}
          </Link>
        </>
      ) : null}
      <span aria-hidden="true" className="text-[var(--muted)]">
        /
      </span>
      <span
        aria-current="page"
        className="font-semibold text-[var(--ink)] truncate"
      >
        {current}
      </span>
    </nav>
  );
}

export function PreviewToolbar() {
  const { sidebarCollapsed, toggleSidebar } = useAppPreview();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--surface)] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3">
      <SidebarSeamToggle
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
      />

      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <div className="md:hidden flex items-center">
          <Brand variant="horizontal" href="/dashboard" />
        </div>
        <HeaderBreadcrumbs />
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <ThemeToggle className="w-11 h-11" />
        <MobileUserMenu />
      </div>
    </header>
  );
}
