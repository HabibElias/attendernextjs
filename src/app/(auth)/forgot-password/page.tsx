import type { Metadata } from 'next';
import { AuthCardHeader } from '@/features/auth/components/auth-card-header';
import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form';

export const metadata: Metadata = { title: 'Reset password — Attender' };

export default function ForgotPasswordPage() {
  return (
    <div className="auth-card mx-auto">
      <AuthCardHeader title="Reset your password">
        Enter your account email and we&apos;ll send a secure reset link.
      </AuthCardHeader>
      <ForgotPasswordForm />
    </div>
  );
}
