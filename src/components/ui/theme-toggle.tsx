'use client';

import { useSyncExternalStore } from 'react';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { MoonHalfRight5Stroke, Sun1Stroke } from '@lineiconshq/free-icons';
import { THEME_STORAGE_KEY, type ThemeMode } from '@/lib/theme';

const THEME_EVENT = 'attender-theme-change';

function readActiveTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function subscribeTheme(onStoreChange: () => void) {
  window.addEventListener(THEME_EVENT, onStoreChange);
  return () => window.removeEventListener(THEME_EVENT, onStoreChange);
}

export function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readActiveTheme,
    () => 'light',
  );

  function toggleTheme() {
    const next: ThemeMode = readActiveTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors in restricted contexts
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  const label =
    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={theme === 'dark'}
      title={label}
      className={`inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors shrink-0 ${className}`.trim()}
    >
      <span className="theme-only-light inline-flex items-center justify-center">
        <Lineicons icon={MoonHalfRight5Stroke} size={17} />
      </span>
      <span className="theme-only-dark inline-flex items-center justify-center">
        <Lineicons icon={Sun1Stroke} size={17} />
      </span>
    </button>
  );
}
