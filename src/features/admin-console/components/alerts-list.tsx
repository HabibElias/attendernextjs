'use client';

import { useTransition } from 'react';
import { toast } from 'sonner';
import { StateMessage } from '@/components/ui/state-message';
import type { SecurityAlert } from '@/lib/types/security';
import { acknowledgeAlertAction } from '../actions/governance-actions';
import { AlertCard } from './alert-card';

export function AlertsList({ alerts }: { alerts: SecurityAlert[] }) {
  const [pending, start] = useTransition();

  const ack = (id: string) =>
    start(async () => {
      const res = await acknowledgeAlertAction(id);
      if (res.error) return void toast.error(res.error.message);
      toast.success('Alert acknowledged.');
    });

  if (alerts.length === 0) {
    return (
      <StateMessage
        tone="success"
        title="Nothing to triage"
        body="No alerts match this filter."
      />
    );
  }
  return (
    <ul className="flex flex-col gap-3">
      {alerts.map((a) => (
        <AlertCard key={a.id} alert={a} disabled={pending} onAck={ack} />
      ))}
    </ul>
  );
}
