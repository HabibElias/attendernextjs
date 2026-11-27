'use client';

import Link from 'next/link';
import { Menu } from '@base-ui/react/menu';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  CalendarDaysStroke,
  ChevronDownStroke,
  ChevronUpStroke,
  ExitStroke,
  User4Stroke,
} from '@lineiconshq/free-icons';
import { UserAvatar } from '@/components/ui/data-table/user-avatar';
import type { AppRole } from '@/lib/mock/app-data';
import { useAppPreview } from './app-preview-context';

const MENU_ITEM_STYLE =
  'flex items-center gap-2.5 rounded-lg px-2.5 min-h-[40px] text-[13px] font-heading font-medium text-[var(--ink)] outline-none cursor-pointer data-[highlighted]:bg-[var(--primary-subtle)] data-[highlighted]:text-[var(--primary)]';

function TriggerFace({
  name,
  email,
  photo,
  collapsed,
}: {
  name: string;
  email: string;
  photo: string;
  collapsed: boolean;
}) {
  if (collapsed) return <UserAvatar name={name} src={photo} />;
  return (
    <>
      <div className="flex items-center gap-2.5 min-w-0">
        <UserAvatar name={name} src={photo} />
        <div className="min-w-0 text-left">
          <p className="text-[13px] font-heading font-semibold text-white truncate">
            {name}
          </p>
          <p className="text-[11px] text-[#9CC5DE] truncate">{email}</p>
        </div>
      </div>
      <span
        className="w-6 h-6 rounded-md bg-white/8 flex flex-col items-center justify-center -space-y-1 text-[#9CC5DE] group-hover:bg-white/15 group-hover:text-white transition-colors shrink-0"
        aria-hidden="true"
      >
        <Lineicons icon={ChevronUpStroke} size={9} strokeWidth={2.2} />
        <Lineicons icon={ChevronDownStroke} size={9} strokeWidth={2.2} />
      </span>
    </>
  );
}

function UserMenuPopup({
  name,
  role,
  showCalendar = false,
  onNavigate,
}: {
  name: string;
  role: AppRole;
  showCalendar?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Menu.Popup className="min-w-[224px] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-xl outline-none">
      <div className="px-2.5 py-2 border-b border-[var(--line)] mb-1">
        <p className="text-[12.5px] font-heading font-semibold text-[var(--ink)] truncate">
          {name}
        </p>
        <p className="text-[11px] text-[var(--muted)] truncate">
          {role === 'teacher' ? 'Instructor Account' : 'Student Account'}
        </p>
      </div>
      <Menu.LinkItem
        closeOnClick
        onClick={onNavigate}
        render={<Link href="/profile" />}
        className={MENU_ITEM_STYLE}
      >
        <Lineicons icon={User4Stroke} size={15} />
        <span>Profile</span>
      </Menu.LinkItem>
      {showCalendar ? (
        <Menu.LinkItem
          closeOnClick
          onClick={onNavigate}
          render={<Link href="/calendar" />}
          className={MENU_ITEM_STYLE}
        >
          <Lineicons icon={CalendarDaysStroke} size={15} />
          <span>Calendar</span>
        </Menu.LinkItem>
      ) : null}
      <Menu.Separator className="my-1 h-px bg-[var(--line)]" />
      <Menu.LinkItem
        closeOnClick
        onClick={onNavigate}
        render={<Link href="/signout" />}
        className="flex items-center gap-2.5 rounded-lg px-2.5 min-h-[40px] text-[13px] font-heading font-semibold text-[var(--danger-ink)] outline-none cursor-pointer data-[highlighted]:bg-[var(--danger-subtle)]"
      >
        <Lineicons icon={ExitStroke} size={15} />
        <span>Sign Out</span>
      </Menu.LinkItem>
    </Menu.Popup>
  );
}

export function SidebarUserMenu({
  collapsed = false,
  onNavigate,
}: {
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const { role, profile } = useAppPreview();

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={`Account menu for ${profile.name}`}
        title={collapsed ? profile.name : undefined}
        className={`group w-full min-h-[48px] rounded-xl border border-white/12 bg-white/5 hover:bg-white/10 transition-colors flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
          collapsed
            ? 'justify-center px-0'
            : 'justify-between gap-2 px-2.5 py-2'
        }`}
      >
        <TriggerFace
          name={profile.name}
          email={profile.email}
          photo={profile.photo}
          collapsed={collapsed}
        />
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner
          side={collapsed ? 'right' : 'top'}
          align="start"
          sideOffset={8}
          className="z-[120]"
        >
          <UserMenuPopup
            name={profile.name}
            role={role}
            onNavigate={onNavigate}
          />
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

export function MobileUserMenu() {
  const { role, profile } = useAppPreview();

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={`Account menu for ${profile.name}`}
        className="md:hidden group inline-flex items-center gap-1.5 min-h-[44px] p-1 pr-2 min-[520px]:px-2 rounded-full border border-[var(--line)] bg-[var(--paper)] hover:border-[var(--primary)] transition-colors cursor-pointer shrink-0"
      >
        <UserAvatar name={profile.name} src={profile.photo} />
        <span className="hidden min-[520px]:inline text-[12.5px] font-heading font-semibold text-[var(--ink)] max-w-[116px] truncate">
          {profile.name}
        </span>
        <span
          className="w-5 h-5 rounded-full flex flex-col items-center justify-center -space-y-1 text-[var(--muted)] group-hover:text-[var(--primary)] transition-colors shrink-0"
          aria-hidden="true"
        >
          <Lineicons icon={ChevronUpStroke} size={9} strokeWidth={2.2} />
          <Lineicons icon={ChevronDownStroke} size={9} strokeWidth={2.2} />
        </span>
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner
          side="bottom"
          align="end"
          sideOffset={8}
          className="z-[120]"
        >
          <UserMenuPopup name={profile.name} role={role} showCalendar />
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
