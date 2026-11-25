import type { Metadata } from 'next';
import { LoginForm } from '@/features/auth/components/login-form';

export const metadata: Metadata = {
  title: 'Sign In — Attender',
  description: 'Sign in to your Attender classroom management account.',
};

export default function LoginPage() {
  return (
    <div className="auth-card mx-auto">
      <div className="mb-7">
        <h1 className="font-heading font-bold text-[28px] sm:text-[32px] leading-tight tracking-[-0.02em] text-[var(--ink)]">
          Welcome back
        </h1>
        <p className="font-body font-normal text-[16px] text-[var(--muted)] mt-2.5 leading-relaxed">
          Sign in to access your classes and attendance records.
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
