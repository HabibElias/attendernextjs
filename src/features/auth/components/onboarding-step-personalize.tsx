'use client';

import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowLeftStroke } from '@lineiconshq/free-icons';
import type {
  OnboardingGoal,
  WorkflowPreference,
} from '@/lib/contracts/profile';
import type { AppRole } from '@/lib/mock/app-data';
import {
  GOAL_CHOICES,
  PREFERENCE_CHOICES,
  ROLE_CHOICES,
} from '@/lib/mock/onboarding-options';
import { OnboardingOptionCard } from './onboarding-option-card';

export type PersonalizeSubStep = 'role' | 'goal' | 'preference';

interface PersonalizeProps {
  subStep: PersonalizeSubStep;
  role: AppRole | null;
  goal?: OnboardingGoal;
  preference?: WorkflowPreference;
  onSelectRole: (r: AppRole) => void;
  onSelectGoal: (g: OnboardingGoal) => void;
  onSelectPreference: (p: WorkflowPreference) => void;
  onBack: () => void;
  onSkip: () => void;
}

function SubStepHeader({
  title,
  accent,
  subtitle,
  subStep,
  onBack,
}: {
  title: string;
  accent: string;
  subtitle: string;
  subStep: PersonalizeSubStep;
  onBack: () => void;
}) {
  const index = subStep === 'role' ? 1 : subStep === 'goal' ? 2 : 3;

  return (
    <div className="mb-5">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 min-h-[44px] -ml-1.5 px-1.5 text-[13px] font-heading font-semibold text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
        >
          <Lineicons icon={ArrowLeftStroke} size={14} />
          <span>
            {subStep === 'role' ? 'Back to welcome' : 'Previous question'}
          </span>
        </button>
        <span className="text-[12px] font-heading font-semibold text-[var(--primary)]">
          Question {index} of 3
        </span>
      </div>
      <h1 className="font-heading font-bold text-[24px] sm:text-[30px] leading-[1.18] tracking-[-0.02em] text-[var(--ink)]">
        {title} <span className="landing-accent-italic">{accent}</span>
      </h1>
      <p className="mt-2 text-[14px] sm:text-[15px] text-[var(--muted)] leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}

function SkipFooter({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="mt-4 flex justify-end">
      <button
        type="button"
        onClick={onSkip}
        className="inline-flex items-center min-h-[44px] px-3 text-[13px] font-heading font-semibold text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
      >
        Skip for now
      </button>
    </div>
  );
}

function RoleStep({ props }: { props: PersonalizeProps }) {
  return (
    <div>
      <SubStepHeader
        title="Choose your"
        accent="campus role"
        subtitle="Select your primary institutional role. This stays bound across all classroom sessions."
        subStep="role"
        onBack={props.onBack}
      />
      <div className="flex flex-col gap-3">
        {ROLE_CHOICES.map((item) => (
          <OnboardingOptionCard
            key={item.value}
            selected={props.role === item.value}
            onSelect={() => props.onSelectRole(item.value)}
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

function GoalStep({ props }: { props: PersonalizeProps }) {
  const activeRole = props.role ?? 'teacher';

  return (
    <div>
      <SubStepHeader
        title="What matters"
        accent="most first?"
        subtitle="Pick your top priority so we highlight the right tools from day one."
        subStep="goal"
        onBack={props.onBack}
      />
      <div className="flex flex-col gap-3">
        {GOAL_CHOICES[activeRole].map((item) => (
          <OnboardingOptionCard
            key={item.value}
            selected={props.goal === item.value}
            onSelect={() => props.onSelectGoal(item.value)}
            title={item.title}
            description={item.description}
            icon={item.icon}
          />
        ))}
      </div>
      <SkipFooter onSkip={props.onSkip} />
    </div>
  );
}

function PreferenceStep({ props }: { props: PersonalizeProps }) {
  const activeRole = props.role ?? 'teacher';

  return (
    <div>
      <SubStepHeader
        title="Pick your"
        accent="check-in mode"
        subtitle="Set your default workflow cadence — you can override it anytime per class."
        subStep="preference"
        onBack={props.onBack}
      />
      <div className="flex flex-col gap-3">
        {PREFERENCE_CHOICES[activeRole].map((item) => (
          <OnboardingOptionCard
            key={item.value}
            selected={props.preference === item.value}
            onSelect={() => props.onSelectPreference(item.value)}
            title={item.title}
            badge={item.badge}
            description={item.description}
            icon={item.icon}
          />
        ))}
      </div>
      <SkipFooter onSkip={props.onSkip} />
    </div>
  );
}

export function OnboardingStepPersonalize(props: PersonalizeProps) {
  if (props.subStep === 'role') return <RoleStep props={props} />;
  if (props.subStep === 'goal') return <GoalStep props={props} />;
  return <PreferenceStep props={props} />;
}
