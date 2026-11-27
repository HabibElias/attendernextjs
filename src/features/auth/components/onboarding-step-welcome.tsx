'use client';

import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowRightStroke } from '@lineiconshq/free-icons';

interface WelcomeProps {
  firstName?: string;
  onStart: () => void;
  onSkipIntro: () => void;
}

export function OnboardingStepWelcome({
  firstName,
  onStart,
  onSkipIntro,
}: WelcomeProps) {
  const greeting = firstName
    ? `${firstName}, take roll call`
    : 'Classroom roll call';

  return (
    <div className="flex flex-col justify-center">
      <h1 className="font-heading font-bold text-[26px] sm:text-[34px] leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
        {greeting} in <span className="landing-accent-italic">seconds</span>,
        not minutes.
      </h1>

      <p className="mt-3.5 text-[15px] sm:text-[16px] text-[var(--muted)] leading-relaxed max-w-[46ch]">
        Configure Attender for your courses in under two minutes — launch timed
        QR sessions as faculty or check in from your seat in three seconds.
      </p>

      <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
        <button
          type="button"
          onClick={onStart}
          className="landing-btn-solid w-full sm:w-auto min-w-[200px]"
        >
          <span>Get Started</span>
          <Lineicons icon={ArrowRightStroke} size={16} />
        </button>
        <button
          type="button"
          onClick={onSkipIntro}
          className="inline-flex items-center justify-center min-h-[44px] px-4 text-[13px] font-heading font-semibold text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
