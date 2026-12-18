import { PASSWORD_RULES, passwordScore } from '@/lib/contracts/password-policy';
import { cn } from '@/lib/utils';

const LEVELS = [
  'Too weak',
  'Too weak',
  'Weak',
  'Fair',
  'Fair',
  'Good',
  'Strong',
];

/** Live checklist that mirrors the server password policy. */
export function PasswordStrength({ value }: { value: string }) {
  const score = passwordScore(value);
  const pct = Math.round((score / PASSWORD_RULES.length) * 100);
  const tone =
    score === PASSWORD_RULES.length
      ? 'bg-[var(--success)]'
      : score >= 4
        ? 'bg-[var(--warning)]'
        : 'bg-[var(--danger)]';
  return (
    <div className="mt-2 space-y-2" aria-live="polite">
      <div className="flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
          <div
            className={cn('h-full transition-all', tone)}
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-[12px] font-semibold text-[var(--muted)] tabular-nums">
          {value ? LEVELS[score] : 'Required'}
        </span>
      </div>
      <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
        {PASSWORD_RULES.map((rule) => {
          const ok = rule.test(value);
          return (
            <li
              key={rule.id}
              className={cn(
                'text-[12px] flex items-center gap-1.5',
                ok ? 'text-[var(--success-ink)]' : 'text-[var(--muted)]',
              )}
            >
              <span aria-hidden>{ok ? '✓' : '○'}</span>
              <span>{rule.label}</span>
              <span className="sr-only">{ok ? 'met' : 'not met'}</span>
            </li>
          );
        })}
      </ul>
      <p className="text-[11px] text-[var(--muted)]">
        Common and breached passwords are rejected.
      </p>
    </div>
  );
}
