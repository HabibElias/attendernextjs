'use client';

import { useState, type FormEvent } from 'react';
import {
  OTPInput,
  REGEXP_ONLY_DIGITS_AND_CHARS,
  type SlotProps,
} from 'input-otp';
import { submitAttendanceInput } from '@/lib/contracts/attendance';

function OtpSlot({ char, isActive, hasFakeCaret }: SlotProps) {
  return (
    <div
      className={`flex-1 min-w-[30px] max-w-[44px] h-13 rounded-xl border text-[18px] sm:text-[20px] font-heading font-bold flex items-center justify-center tabular-nums transition-colors ${
        isActive
          ? 'border-[var(--primary)] bg-[var(--primary-subtle)] text-[var(--primary)] ring-2 ring-[var(--primary)]/20'
          : 'border-[var(--line-strong)] bg-[var(--paper)] text-[var(--ink)]'
      }`}
    >
      {char ?? ''}
      {hasFakeCaret ? (
        <span className="w-0.5 h-5 bg-[var(--primary)] animate-pulse" />
      ) : null}
    </div>
  );
}

function OtpActions({
  canSubmit,
  onTestSample,
}: {
  canSubmit: boolean;
  onTestSample: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button
        type="submit"
        disabled={!canSubmit}
        className="button button-primary min-h-[44px] px-5 py-2 text-[14px]"
      >
        Submit Attendance
      </button>
      <button
        type="button"
        onClick={onTestSample}
        className="min-h-[44px] px-3 rounded-lg border border-dashed border-[var(--line-strong)] bg-transparent text-[12px] font-heading font-medium text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--primary)]"
      >
        Preview: Test Sample Code
      </button>
    </div>
  );
}

function OtpTokenInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <OTPInput
        maxLength={8}
        pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
        value={value}
        onChange={onChange}
        containerClassName="flex w-full max-w-[360px] items-center justify-center gap-1 sm:gap-1.5"
        aria-label="6 to 8 character classroom session code"
        render={({ slots }) => (
          <div className="flex w-full items-center justify-center gap-1 sm:gap-1.5">
            {slots.map((slot, idx) => (
              <OtpSlot key={idx} {...slot} />
            ))}
          </div>
        )}
      />
      <p className="text-[12px] text-[var(--muted)]">
        Supports 6–8 character tokens; auto-submits when matched.
      </p>
    </div>
  );
}

export function OtpCodeForm({
  activeSessionCode,
  isSessionActive,
  onSubmitCode,
  onValidationError,
}: {
  activeSessionCode: string;
  isSessionActive: boolean;
  onSubmitCode: (code: string) => void;
  onValidationError: (msg: string) => void;
}) {
  const [value, setValue] = useState('');

  function submitCandidate(candidate: string) {
    const parsed = submitAttendanceInput.safeParse({ code: candidate });
    if (!parsed.success) {
      onValidationError('Enter a valid 6 to 8 character uppercase code.');
      return;
    }
    onSubmitCode(parsed.data.code);
  }

  function handleChange(next: string) {
    const clean = next.toUpperCase();
    setValue(clean);
    if (isSessionActive && clean === activeSessionCode) submitCandidate(clean);
  }

  return (
    <form
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        submitCandidate(value);
      }}
      className="space-y-4"
    >
      <OtpTokenInput value={value} onChange={handleChange} />
      <OtpActions
        canSubmit={value.length >= 6}
        onTestSample={() =>
          handleChange(isSessionActive ? activeSessionCode : '000000')
        }
      />
    </form>
  );
}
