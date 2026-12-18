import { redirect } from 'next/navigation';
import { Suspense, type ReactNode } from 'react';
import { AppPreviewProvider } from '@/components/app/app-preview-context';
import { AppShell } from '@/components/app/app-shell';
import { BackendUnavailable } from '@/components/app/backend-unavailable';
import { loadWorkspaceState } from '@/server/dal/workspace';

export default async function AppGroupLayout({
  children,
}: {
  children: ReactNode;
}) {
  const state = await loadWorkspaceState();
  if (state.status === 'unauthenticated') redirect('/login');
  if (state.status === 'onboarding') redirect('/onboarding');
  if (state.status === 'admin') redirect('/admin');
  if (state.status === 'unavailable') return <BackendUnavailable />;

  return (
    <Suspense fallback={<div className="min-h-dvh bg-[var(--paper)]" />}>
      <AppPreviewProvider initialData={state.data}>
        <AppShell>{children}</AppShell>
      </AppPreviewProvider>
    </Suspense>
  );
}
