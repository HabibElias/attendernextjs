'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { Brand } from '@/components/ui/brand';
import {
  getMobileBottomLinks,
  getRoleNavLinks,
  isNavItemActive,
} from './app-nav-config';
import { useAppPreview } from './app-preview-context';
import { PreviewToolbar } from './preview-toolbar';
import { SidebarUserMenu } from './sidebar-user-menu';

function SidebarBrandHeader({
  collapsed,
  roleLabel,
}: {
  collapsed: boolean;
  roleLabel: string;
}) {
  return (
    <div className={collapsed ? 'flex justify-center' : 'px-2'}>
      <Brand
        variant={collapsed ? 'icon' : 'horizontal'}
        theme="white"
        href="/dashboard"
        priority
      />
      {collapsed ? null : (
        <p className="mt-3 text-[11px] font-heading uppercase tracking-wider text-[#9CC5DE]">
          {roleLabel}
        </p>
      )}
    </div>
  );
}

function DesktopSidebar() {
  const pathname = usePathname();
  const { role, sidebarCollapsed } = useAppPreview();
  const links = getRoleNavLinks(role);
  const roleLabel = role === 'teacher' ? 'Instructor Portal' : 'Student Portal';

  return (
    <aside
      className={`app-sidebar ${sidebarCollapsed ? 'app-sidebar-collapsed' : ''}`}
    >
      <SidebarBrandHeader collapsed={sidebarCollapsed} roleLabel={roleLabel} />
      <nav className="mt-7 flex flex-col gap-1.5" aria-label="App Navigation">
        {links.map((item) => {
          const active = isNavItemActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              title={sidebarCollapsed ? item.label : undefined}
              aria-label={item.label}
              className={`app-nav-item ${active ? 'app-nav-active' : ''} ${
                sidebarCollapsed ? 'justify-center px-0' : ''
              }`}
            >
              <Lineicons icon={item.icon} size={17} />
              {sidebarCollapsed ? null : <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto pt-4 border-t border-white/10">
        <SidebarUserMenu collapsed={sidebarCollapsed} />
      </div>
    </aside>
  );
}

function MobileBottomBar() {
  const pathname = usePathname();
  const { role } = useAppPreview();
  const mobileLinks = getMobileBottomLinks(role);

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 app-mobile-bar h-16 px-2 grid-cols-4 gap-1"
    >
      {mobileLinks.map((item) => {
        const active = isNavItemActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-lg text-[11px] font-heading font-medium transition-colors ${
              active
                ? 'text-[var(--primary)] font-semibold'
                : 'text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            <Lineicons icon={item.icon} size={17} />
            <span>{item.mobileLabel}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { sidebarCollapsed, actionError, clearActionError } = useAppPreview();

  return (
    <div
      className={
        sidebarCollapsed ? 'app-shell app-shell-collapsed' : 'app-shell'
      }
    >
      <DesktopSidebar />
      <div className="min-w-0 flex flex-col">
        <PreviewToolbar />
        <main className="flex-1 flex flex-col p-4 sm:p-6 lg:p-8 pb-24 md:pb-10 max-w-[1180px] w-full mx-auto">
          {actionError ? (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-[var(--danger)]/30 bg-[var(--danger-subtle)] text-[var(--danger-ink)] px-4 py-2.5 text-[13px] font-medium flex items-center justify-between gap-3"
            >
              <span>{actionError}</span>
              <button
                type="button"
                onClick={clearActionError}
                className="text-[12px] font-heading font-semibold underline shrink-0"
              >
                Dismiss
              </button>
            </div>
          ) : null}
          {children}
        </main>
      </div>
      <MobileBottomBar />
    </div>
  );
}
