import type { Metadata } from 'next';
import { SignupForm } from '@/features/auth/components/signup-form';

export const metadata: Metadata = {
  title: 'Create Account — Attender',
  description: 'Create an account to start managing or attending classes.',
};

export default function SignupPage() {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="mb-8">
        <h1 className="font-heading font-semibold text-[32px] leading-tight text-[var(--ink)]">
          Create account
        </h1>
        <p className="font-body font-normal text-[18px] text-[var(--muted)] mt-2">
          Join Attender for streamlined classroom attendance.
        </p>
      </div>
      <SignupForm />
    </div>
  );
}
