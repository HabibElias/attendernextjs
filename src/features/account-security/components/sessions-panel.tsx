'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';
import { Panel } from '@/components/ui/panel';
import { StateMessage } from '@/components/ui/state-message';
import type { AccountSession } from '@/lib/types/security';
import {
  logoutEverywhereAction,
  revokeSessionAction,
} from '../actions/account-actions';
import { SessionRow } from './session-row';

export function SessionsPanel({ sessions }: { sessions: AccountSession[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  const revoke = (id: string) =>
    start(async () => {
      const res = await revokeSessionAction(id);
      if (res.error) return void toast.error(res.error.message);
      toast.success('Session signed out.');
    });

  const everywhere = () =>
    start(async () => {
      const res = await logoutEverywhereAction();
      if (res.error) return void toast.error(res.error.message);
      router.push(res.data.redirectUrl);
    });

  return (
    <Panel
      title="Active sessions"
      description="Sessions end after 30 minutes idle or 12 hours total."
      action={
        <button
          type="button"
          onClick={everywhere}
          disabled={pending}
          className="button button-danger min-h-[40px] px-4"
        >
          Sign out everywhere
        </button>
      }
    >
      {sessions.length === 0 ? (
        <StateMessage
          title="No active sessions"
          body="Sign in again to start a new session."
        />
      ) : (
        <ul className="divide-y divide-[var(--line)]">
          {sessions.map((s) => (
            <SessionRow
              key={s.id}
              session={s}
              disabled={pending}
              onRevoke={revoke}
            />
          ))}
        </ul>
      )}
    </Panel>
  );
}
