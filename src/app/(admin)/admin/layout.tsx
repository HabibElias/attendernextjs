import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { ConsoleShell } from '@/components/app/console-shell';
import { StateMessage } from '@/components/ui/state-message';
import { ADMIN_LINKS } from '@/features/admin-console/components/admin-nav';
import { getServerProfile } from '@/server/dal/workspace';

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const profile = await getServerProfile();
  if (!profile) redirect('/login');
  const meta = profile as typeof profile & { mfaEnabled?: boolean };
  if ((profile.role as string) !== 'admin') {
    return (
      <main className="mx-auto max-w-lg px-4 py-16">
        <StateMessage
          tone="danger"
          role="alert"
          title="Permission denied"
          body="The admin console is limited to security administrators. Request a role change from your security settings if you need access."
          action={
            <Link
              href="/dashboard"
              className="button button-primary min-h-[44px] px-5"
            >
              Back to dashboard
            </Link>
          }
        />
      </main>
    );
  }
  if (!meta.mfaEnabled) redirect('/account/security?setup=mfa');
  return (
    <ConsoleShell
      title="Security admin"
      userLabel={profile.email}
      links={ADMIN_LINKS}
    >
      {children}
    </ConsoleShell>
  );
}
