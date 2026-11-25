import type { Metadata } from 'next';
import { LoginForm } from '@/features/auth/components/login-form';

export const metadata: Metadata = {
  title: 'Sign In — Attender',
  description: 'Sign in to your Attender classroom management account.',
};

export default function LoginPage() {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="mb-8">
        <h1 className="font-heading font-semibold text-[32px] leading-tight text-(--ink)">
          Welcome back
        </h1>
        <p className="font-body font-normal text-[18px] text-(--muted) mt-2">
          Sign in to access your classes and attendance records.
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
