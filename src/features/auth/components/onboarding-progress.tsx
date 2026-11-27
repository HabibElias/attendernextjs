'use client';

import { Lineicons } from '@lineiconshq/react-lineicons';
import { CheckStroke } from '@lineiconshq/free-icons';
import { ONBOARDING_STEP_META } from '@/lib/mock/onboarding-options';

interface ProgressProps {
  currentStep: 1 | 2 | 3 | 4;
  subProgress: number;
  maxVisited: number;
  onJumpStep: (step: 1 | 2 | 3 | 4) => void;
}

function StepPill({
  step,
  label,
  currentStep,
  maxVisited,
  onJumpStep,
}: {
  step: 1 | 2 | 3 | 4;
  label: string;
  currentStep: number;
  maxVisited: number;
  onJumpStep: (step: 1 | 2 | 3 | 4) => void;
}) {
  const isCompleted = step < currentStep;
  const isCurrent = step === currentStep;
  const canJump = step <= maxVisited && !isCurrent;

  return (
    <button
      type="button"
      disabled={!canJump}
      onClick={() => canJump && onJumpStep(step)}
      className={`inline-flex items-center gap-2 text-[12px] font-heading transition-colors text-left py-1 rounded-md disabled:opacity-100 ${
        canJump
          ? 'cursor-pointer hover:text-[var(--primary)]'
          : 'cursor-default'
      } ${
        isCurrent
          ? 'font-semibold text-[var(--ink)]'
          : isCompleted
            ? 'font-medium text-[var(--primary)]'
            : 'font-medium text-[var(--muted)]'
      }`}
    >
      <span
        className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center shrink-0 border transition-colors ${
          isCompleted
            ? 'bg-[var(--success)] border-[var(--success)] text-white'
            : isCurrent
              ? 'bg-[var(--primary)] border-[var(--primary)] text-white'
              : 'bg-[var(--paper)] border-[var(--line-strong)] text-[var(--muted)]'
        }`}
      >
        {isCompleted ? (
          <Lineicons icon={CheckStroke} size={10} strokeWidth={2.5} />
        ) : (
          step
        )}
      </span>
      <span className="truncate">{label}</span>
    </button>
  );
}

export function OnboardingProgress({
  currentStep,
  subProgress,
  maxVisited,
  onJumpStep,
}: ProgressProps) {
  const basePct = (currentStep - 1) * 25;
  const pct = currentStep === 2 ? basePct + subProgress : currentStep * 25;
  const activeMeta = ONBOARDING_STEP_META[currentStep - 1];

  return (
    <div className="border-b border-[var(--line)] pb-4 sm:pb-5 mb-5 sm:mb-7">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="font-heading text-[13px] font-semibold text-[var(--ink)]">
          Step {currentStep} of 4 · {activeMeta.label}
        </span>
        <span className="text-[12px] font-medium text-[var(--muted)]">
          Under 2 min setup
        </span>
      </div>

      <div
        role="progressbar"
        aria-label="Onboarding progress"
        aria-valuemin={1}
        aria-valuemax={4}
        aria-valuenow={currentStep}
        className="w-full h-2 rounded-full bg-[var(--paper)] overflow-hidden border border-[var(--line)]"
      >
        <div
          className="h-full rounded-full bg-[var(--primary)] transition-all duration-300 ease-out"
          style={{ width: `${Math.min(100, Math.max(25, pct))}%` }}
        />
      </div>

      <div className="hidden sm:grid grid-cols-4 gap-2 mt-3.5">
        {ONBOARDING_STEP_META.map((item) => (
          <StepPill
            key={item.key}
            step={item.step}
            label={item.label}
            currentStep={currentStep}
            maxVisited={maxVisited}
            onJumpStep={onJumpStep}
          />
        ))}
      </div>
    </div>
  );
}
