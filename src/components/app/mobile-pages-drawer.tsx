'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  MenuHamburger1Stroke,
  XmarkCircleStroke,
} from '@lineiconshq/free-icons';
import { getRoleNavLinks, isNavItemActive } from './app-nav-config';
import { useAppPreview } from './app-preview-context';
import { SidebarUserMenu } from './sidebar-user-menu';

function DrawerNavLinks({
  links,
  pathname,
  onSelect,
}: {
  links: ReturnType<typeof getRoleNavLinks>;
  pathname: string;
  onSelect: () => void;
}) {
  return (
    <nav
      className="mt-5 flex flex-col gap-1.5"
      aria-label="All workspace pages"
    >
      {links.map((item) => {
        const active = isNavItemActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onSelect}
            className={`app-nav-item ${active ? 'app-nav-active' : ''}`}
          >
            <Lineicons icon={item.icon} size={17} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function MobilePagesDrawer() {
  const pathname = usePathname();
  const { role } = useAppPreview();
  const [open, setOpen] = useState(false);
  const links = getRoleNavLinks(role);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Open workspace pages"
        className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--primary)] shrink-0"
      >
        <Lineicons icon={MenuHamburger1Stroke} size={16} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[95] bg-black/50 backdrop-blur-xs" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-[100] w-[280px] max-w-[85vw] bg-[var(--app-sidebar)] text-white border-l border-white/10 p-5 flex flex-col shadow-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <Dialog.Title className="font-heading text-[16px] font-semibold text-white">
              Workspace Pages
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close workspace navigation"
              className="w-11 h-11 rounded-lg inline-flex items-center justify-center text-[#9CC5DE] hover:bg-white/10 hover:text-white"
            >
              <Lineicons icon={XmarkCircleStroke} size={18} />
            </Dialog.Close>
          </div>
          <DrawerNavLinks
            links={links}
            pathname={pathname}
            onSelect={() => setOpen(false)}
          />
          <div className="mt-auto pt-4 border-t border-white/10">
            <SidebarUserMenu onNavigate={() => setOpen(false)} />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
