import type { Metadata } from 'next';
import { OnboardingForm } from '@/features/auth/components/onboarding-form';

export const metadata: Metadata = {
  title: 'Choose Role — Attender',
  description: 'Select your institutional role as an instructor or student.',
};

export default function OnboardingPage() {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="mb-8">
        <h1 className="font-heading font-semibold text-[32px] leading-tight text-[var(--ink)]">
          Select your role
        </h1>
        <p className="font-body font-normal text-[18px] text-[var(--muted)] mt-2">
          Choose your primary campus role to configure your workspace.
        </p>
      </div>
      <OnboardingForm />
    </div>
  );
}
