import type { Metadata } from 'next';
import { OnboardingForm } from '@/features/auth/components/onboarding-form';

export const metadata: Metadata = {
  title: 'Choose Role — Attender',
  description: 'Select your institutional role as an instructor or student.',
};

export default function OnboardingPage() {
  return (
    <div className="auth-card mx-auto">
      <div className="mb-7">
        <h1 className="font-heading font-bold text-[28px] sm:text-[32px] leading-tight tracking-[-0.02em] text-[var(--ink)]">
          Select your role
        </h1>
        <p className="font-body font-normal text-[16px] text-[var(--muted)] mt-2.5 leading-relaxed">
          Choose your primary campus role to configure your workspace.
        </p>
      </div>
      <OnboardingForm />
    </div>
  );
}
