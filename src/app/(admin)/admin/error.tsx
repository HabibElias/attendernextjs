'use client';

import { StateMessage } from '@/components/ui/state-message';

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const forbidden = error.message.includes('FORBIDDEN');
  return (
    <StateMessage
      tone="danger"
      role="alert"
      title={forbidden ? 'Permission denied' : 'Admin data could not load'}
      body={
        forbidden
          ? 'Your session no longer has admin rights. Sign in again.'
          : `The API may be unavailable.${error.digest ? ` Reference: ${error.digest}` : ''}`
      }
      action={
        <button
          type="button"
          onClick={reset}
          className="button button-primary min-h-[44px] px-5"
        >
          Try again
        </button>
      }
    />
  );
}
