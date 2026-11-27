import type { Metadata } from 'next';
import { SignoutCard } from '@/features/auth/components/signout-card';

export const metadata: Metadata = {
  title: 'Signing Out — Attender',
  description: 'Signing out of your Attender workspace.',
};

export default function SignoutPage() {
  return <SignoutCard />;
}
