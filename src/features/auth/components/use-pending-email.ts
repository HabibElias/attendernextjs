'use client';

import { useSyncExternalStore } from 'react';

const KEY = 'attender:pending-email';

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  return () => window.removeEventListener('storage', onChange);
}

/** Reads the email stashed at sign-up (kept out of the URL on purpose). */
export function usePendingEmail(): string {
  return useSyncExternalStore(
    subscribe,
    () => sessionStorage.getItem(KEY) ?? '',
    () => '',
  );
}
