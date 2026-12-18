import type { Metadata } from 'next';
import { AuthCardHeader } from '@/features/auth/components/auth-card-header';
import { VerifyEmailPanel } from '@/features/auth/components/verify-email-panel';

export const metadata: Metadata = {
  title: 'Confirm email — Attender',
  referrer: 'no-referrer',
};

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  return (
    <div className="auth-card mx-auto">
      <AuthCardHeader title="Confirm your email">
        Activate your Attender account.
      </AuthCardHeader>
      <VerifyEmailPanel token={token ?? null} />
    </div>
  );
}
