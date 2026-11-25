import type { Metadata } from 'next';
import { NotFoundView } from '@/components/ui/not-found-view';

export const metadata: Metadata = {
  title: 'Page Not Found — Attender',
  description: 'The requested Attender page could not be found.',
};

export default function NotFoundPage() {
  return <NotFoundView />;
}
