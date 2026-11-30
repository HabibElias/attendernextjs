'use client';

import { ROLE_CHOICES } from '@/lib/mock/onboarding-options';
import type { AppRole } from '@/lib/types/attender';
import { OnboardingOptionCard } from './onboarding-option-card';

export function OnboardingStepWelcome(props: {
  firstName?: string;
  role: AppRole | null;
  onSelectRole: (role: AppRole) => void;
}) {
  const { firstName, role, onSelectRole } = props;
  const greeting = firstName
    ? `${firstName}, welcome to Attender`
    : 'Welcome to Attender';

  return (
    <div>
      <h1 className="font-heading font-bold text-[24px] sm:text-[30px] leading-[1.18] tracking-[-0.02em] text-[var(--ink)]">
        {greeting}.
      </h1>
      <p className="mt-2 text-[14px] text-[var(--muted)] leading-relaxed">
        Choose how you use Attender. Your role unlocks the tools and courses
        built for your daily workflow.
      </p>

      <div className="space-y-3 mt-5">
        {ROLE_CHOICES.map((item) => (
          <OnboardingOptionCard
            key={item.value}
            selected={role === item.value}
            onSelect={() => onSelectRole(item.value)}
            title={item.title}
            badge={item.badge}
            description={item.description}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  );
}
