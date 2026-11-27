'use client';

import { Lineicons } from '@lineiconshq/react-lineicons';
import { CheckStroke } from '@lineiconshq/free-icons';
import type { OnboardingIconKey } from '@/lib/mock/onboarding-options';
import { resolveOnboardingIcon } from './onboarding-illustration';

interface OptionCardProps {
  selected: boolean;
  onSelect: () => void;
  title: string;
  description: string;
  icon: OnboardingIconKey;
  badge?: string;
}

export function OnboardingOptionCard({
  selected,
  onSelect,
  title,
  description,
  icon,
  badge,
}: OptionCardProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`onboarding-option ${selected ? 'selected' : ''}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-4 -bottom-4 -rotate-45 text-[var(--primary)] transition-opacity ${
          selected ? 'opacity-[0.15]' : 'opacity-[0.07]'
        }`}
      >
        <Lineicons icon={resolveOnboardingIcon(icon)} size={82} />
      </div>

      <div className="relative z-10 flex-1 min-w-0 pr-2">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span className="font-heading font-semibold text-[15px] sm:text-[16px] text-[var(--ink)]">
            {title}
          </span>
          {badge && (
            <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-heading font-semibold bg-[var(--paper)] border border-[var(--line)] text-[var(--primary)]">
              {badge}
            </span>
          )}
        </div>
        <p className="text-[13px] text-[var(--muted)] leading-[1.55]">
          {description}
        </p>
      </div>

      <span
        className={`relative z-10 w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
          selected
            ? 'bg-[var(--primary)] border-[var(--primary)] text-white'
            : 'border-[var(--line-strong)] bg-[var(--surface)] text-transparent'
        }`}
      >
        <Lineicons icon={CheckStroke} size={12} strokeWidth={2.4} />
      </span>
    </button>
  );
}
