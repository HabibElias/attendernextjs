import type { ReactNode } from 'react';
import { AuthShowcase } from '@/features/auth/components/auth-showcase';
import { Brand } from '@/components/ui/brand';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen grid lg:grid-cols-12 bg-[var(--paper)]">
      <AuthShowcase />
      <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center px-6 sm:px-10 lg:px-12 py-12">
        <div className="mb-8 lg:hidden">
          <Brand variant="horizontal" priority />
        </div>
        {children}
      </div>
    </main>
  );
}
