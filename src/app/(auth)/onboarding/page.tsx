import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { BackendUnavailable } from '@/components/app/backend-unavailable';
import { OnboardingForm } from '@/features/auth/components/onboarding-form';
import { BackendActionError } from '@/server/dal/errors';
import { getServerProfile } from '@/server/dal/workspace';

export const metadata: Metadata = {
  title: 'Workspace Setup — Attender',
  description:
    'Set up your Attender instructor or student workspace in under two minutes.',
};

export default async function OnboardingPage() {
  let profile = null;
  try {
    profile = await getServerProfile();
  } catch (err) {
    if (
      err instanceof BackendActionError &&
      err.code === 'SERVICE_UNAVAILABLE'
    ) {
      return <BackendUnavailable />;
    }
    throw err;
  }

  if (!profile) redirect('/login');
  if (profile.profileComplete && profile.role) redirect('/dashboard');

  const firstName = profile.fullName.trim().split(/\s+/)[0] || '';
  return (
    <OnboardingForm
      initialFirstName={firstName}
      initialFullName={profile.fullName}
      userId={profile.id}
    />
  );
}
