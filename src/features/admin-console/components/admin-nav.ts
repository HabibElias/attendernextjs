import type { ConsoleLink } from '@/components/app/console-nav';

export const ADMIN_LINKS: ConsoleLink[] = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/alerts', label: 'Alerts' },
  { href: '/admin/users', label: 'Users' },
  { href: '/admin/roles', label: 'Roles & approvals' },
  { href: '/admin/access-review', label: 'Access review' },
  { href: '/admin/audit', label: 'Audit trail' },
  { href: '/admin/backups', label: 'Backups' },
  { href: '/account/security', label: 'My security' },
];
