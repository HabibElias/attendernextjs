import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Tone = 'neutral' | 'danger' | 'warning' | 'success';

const TONES: Record<Tone, string> = {
  neutral: 'border-[var(--line)] bg-[var(--surface)]',
  danger: 'border-[var(--danger)]/40 bg-[var(--danger-subtle)]',
  warning: 'border-[var(--warning)]/50 bg-[var(--warning-subtle)]',
  success: 'border-[var(--success)]/40 bg-[var(--success-subtle)]',
};

/** Empty, error, permission-denied, and confirmation states. */
export function StateMessage({
  title,
  body,
  tone = 'neutral',
  action,
  role,
}: {
  title: string;
  body?: string;
  tone?: Tone;
  action?: ReactNode;
  role?: 'alert' | 'status';
}) {
  return (
    <div
      role={role}
      className={cn(
        'rounded-[var(--radius)] border px-5 py-6 text-center',
        TONES[tone],
      )}
    >
      <p className="font-heading text-[15px] font-semibold text-[var(--ink)]">
        {title}
      </p>
      {body ? (
        <p className="mx-auto mt-1 max-w-md text-[13px] leading-relaxed text-[var(--muted)]">
          {body}
        </p>
      ) : null}
      {action ? <div className="mt-4 flex justify-center">{action}</div> : null}
    </div>
  );
}

export function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'animate-pulse rounded-[var(--radius-sm)] bg-[var(--line)]/60',
        className,
      )}
    />
  );
}
