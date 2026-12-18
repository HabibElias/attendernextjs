import type { Metadata } from 'next';
import { AuthCardHeader } from '@/features/auth/components/auth-card-header';
import { CheckEmailPanel } from '@/features/auth/components/check-email-panel';

export const metadata: Metadata = { title: 'Verify your email — Attender' };

export default function CheckEmailPage() {
  return (
    <div className="auth-card mx-auto">
      <AuthCardHeader title="Check your email">
        One more step before your account is active.
      </AuthCardHeader>
      <CheckEmailPanel />
    </div>
  );
}
