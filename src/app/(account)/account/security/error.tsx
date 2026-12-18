'use client';

import { StateMessage } from '@/components/ui/state-message';

export default function SecurityError({ reset }: { reset: () => void }) {
  return (
    <StateMessage
      tone="danger"
      role="alert"
      title="Security settings could not load"
      body="The attendance backend may be unavailable. Your account is unchanged."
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
