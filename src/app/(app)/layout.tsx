import { Suspense, type ReactNode } from 'react';
import { AppPreviewProvider } from '@/components/app/app-preview-context';
import { AppShell } from '@/components/app/app-shell';

export default function AppGroupLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[var(--paper)]" />}>
      <AppPreviewProvider>
        <AppShell>{children}</AppShell>
      </AppPreviewProvider>
    </Suspense>
  );
}
