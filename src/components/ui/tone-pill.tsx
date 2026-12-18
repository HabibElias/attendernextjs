import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type PillTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

const TONES: Record<PillTone, string> = {
  neutral: 'bg-[var(--paper)] text-[var(--muted)] border border-[var(--line)]',
  success: 'bg-[var(--success-subtle)] text-[var(--success-ink)]',
  warning: 'bg-[var(--warning-subtle)] text-[var(--warning-ink)]',
  danger: 'bg-[var(--danger-subtle)] text-[var(--danger-ink)]',
  info: 'bg-[var(--primary-subtle)] text-[var(--primary)]',
};

export function TonePill({
  tone,
  children,
}: {
  tone: PillTone;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold',
        TONES[tone],
      )}
    >
      {children}
    </span>
  );
}
