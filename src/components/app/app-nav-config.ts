import {
  Bolt2Stroke,
  Book1Stroke,
  CalendarDaysStroke,
  Camera1Stroke,
  Home2Stroke,
  HourglassStroke,
  User4Stroke,
} from '@lineiconshq/free-icons';
import type { AppRole } from '@/lib/mock/app-data';

export const APP_NAV_LINKS = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    mobileLabel: 'Home',
    icon: Home2Stroke,
  },
  {
    href: '/classes',
    label: 'Classes',
    mobileLabel: 'Classes',
    icon: Book1Stroke,
  },
  {
    href: '/calendar',
    label: 'Calendar',
    mobileLabel: 'Calendar',
    icon: CalendarDaysStroke,
  },
  {
    href: '/sessions',
    label: 'Live Sessions',
    mobileLabel: 'Sessions',
    icon: Bolt2Stroke,
  },
  {
    href: '/scan',
    label: 'QR Check-In',
    mobileLabel: 'Scan',
    icon: Camera1Stroke,
  },
  {
    href: '/requests',
    label: 'Requests',
    mobileLabel: 'Requests',
    icon: HourglassStroke,
  },
  {
    href: '/profile',
    label: 'Profile',
    mobileLabel: 'Profile',
    icon: User4Stroke,
  },
] as const;

export function isNavItemActive(pathname: string, href: string) {
  if (pathname === href) return true;
  if (href === '/classes' && pathname.startsWith('/classes/')) return true;
  if (href === '/sessions' && pathname.startsWith('/sessions/')) return true;
  return false;
}

export function getRoleNavLinks(role: AppRole) {
  const hiddenHref = role === 'teacher' ? '/scan' : '/sessions';
  return APP_NAV_LINKS.filter(
    (item) => item.href !== '/profile' && item.href !== hiddenHref,
  );
}

export function getMobileBottomLinks(role: AppRole) {
  const allowed = new Set<string>([
    '/dashboard',
    '/classes',
    role === 'teacher' ? '/sessions' : '/scan',
    '/requests',
  ]);
  return APP_NAV_LINKS.filter((item) => allowed.has(item.href));
}
