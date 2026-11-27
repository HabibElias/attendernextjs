import type { Metadata } from 'next';
import { CalendarView } from '@/components/app/calendar-view';

export const metadata: Metadata = {
  title: 'Calendar — Attender',
};

export default function CalendarPage() {
  return <CalendarView />;
}
