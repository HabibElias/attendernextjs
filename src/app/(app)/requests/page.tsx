import type { Metadata } from 'next';
import { RequestsView } from '@/components/app/requests-view';

export const metadata: Metadata = {
  title: 'Excuse Requests — Attender',
};

export default function RequestsPage() {
  return <RequestsView />;
}
