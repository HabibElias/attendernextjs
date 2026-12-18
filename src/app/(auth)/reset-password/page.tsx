import type { Metadata } from 'next';
import { AuthCardHeader } from '@/features/auth/components/auth-card-header';
import { ResetPasswordForm } from '@/features/auth/components/reset-password-form';

export const metadata: Metadata = {
  title: 'Choose a new password — Attender',
  referrer: 'no-referrer',
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  return (
    <div className="auth-card mx-auto">
      <AuthCardHeader title="Choose a new password">
        All signed-in devices will be signed out after the change.
      </AuthCardHeader>
      <ResetPasswordForm token={token ?? null} />
    </div>
  );
}
