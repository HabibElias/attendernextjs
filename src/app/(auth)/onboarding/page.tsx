import type { Metadata } from 'next';
import { OnboardingForm } from '@/features/auth/components/onboarding-form';

export const metadata: Metadata = {
  title: 'Workspace Setup — Attender',
  description:
    'Set up your Attender instructor or student workspace in under two minutes.',
};

export default function OnboardingPage() {
  return <OnboardingForm />;
}
