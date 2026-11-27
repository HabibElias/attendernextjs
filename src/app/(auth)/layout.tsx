import type { ReactNode } from 'react';
import { AuthLayoutFrame } from '@/features/auth/components/auth-layout-frame';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <AuthLayoutFrame>{children}</AuthLayoutFrame>;
}
