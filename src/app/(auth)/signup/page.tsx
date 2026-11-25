import type { Metadata } from 'next';
import { SignupForm } from '@/features/auth/components/signup-form';

export const metadata: Metadata = {
  title: 'Create Account — Attender',
  description: 'Create an account to start managing or attending classes.',
};

export default function SignupPage() {
  return (
    <div className="auth-card mx-auto">
      <div className="mb-7">
        <h1 className="font-heading font-bold text-[28px] sm:text-[32px] leading-tight tracking-[-0.02em] text-[var(--ink)]">
          Create account
        </h1>
        <p className="font-body font-normal text-[16px] text-[var(--muted)] mt-2.5 leading-relaxed">
          Join Attender for streamlined classroom attendance.
        </p>
      </div>
      <SignupForm />
    </div>
  );
}
