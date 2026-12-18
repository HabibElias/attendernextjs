import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { ConsoleShell } from '@/components/app/console-shell';
import { getServerProfile } from '@/server/dal/workspace';

export default async function AccountLayout({
  children,
}: {
  children: ReactNode;
}) {
  const profile = await getServerProfile();
  if (!profile) redirect('/login');
  const home =
    (profile.role as string) === 'admin'
      ? { href: '/admin', label: 'Admin console' }
      : { href: '/dashboard', label: 'Dashboard' };
  return (
    <ConsoleShell
      title="Account"
      userLabel={profile.email}
      links={[home, { href: '/account/security', label: 'Security' }]}
    >
      {children}
    </ConsoleShell>
  );
}
