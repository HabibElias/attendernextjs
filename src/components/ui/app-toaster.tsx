'use client';

import { useSyncExternalStore } from 'react';
import { Toaster } from 'sonner';
import type { ThemeMode } from '@/lib/theme';

function readTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function subscribeTheme(onChange: () => void) {
  window.addEventListener('attender-theme-change', onChange);
  return () => window.removeEventListener('attender-theme-change', onChange);
}

export function AppToaster() {
  const theme = useSyncExternalStore<'light' | 'dark'>(
    subscribeTheme,
    readTheme,
    () => 'light',
  );

  return (
    <Toaster
      theme={theme}
      position="bottom-right"
      richColors
      closeButton
      toastOptions={{
        style: {
          fontFamily: 'var(--font-body)',
          borderRadius: '12px',
        },
      }}
    />
  );
}
