'use client';

import { useForm } from '@tanstack/react-form';
import {
  OTPInput,
  REGEXP_ONLY_DIGITS_AND_CHARS,
  type SlotProps,
} from 'input-otp';
import { toast } from 'sonner';
import { FormFieldError } from '@/components/ui/field-error';
import { submitAttendanceInput } from '@/lib/contracts/attendance';
import { zodFormValidator } from '@/lib/forms/zod-validator';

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

function OtpFieldRow({
  value,
  errors,
  submitted,
  canSubmit,
  onChange,
  onTestSample,
}: {
  value: string;
  errors: unknown[];
  submitted: boolean;
  canSubmit: boolean;
  onChange: (v: string) => void;
  onTestSample: () => void;
}) {
  return (
    <>
      <OtpTokenInput value={value} onChange={onChange} />
      <div className="text-center">
        <FormFieldError errors={errors} submitted={submitted} />
      </div>
      <OtpActions canSubmit={canSubmit} onTestSample={onTestSample} />
    </>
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
  const form = useForm({
    defaultValues: { code: '' },
    validators: {
      onSubmit: zodFormValidator<{ code: string }>(submitAttendanceInput),
    },
    onSubmit: ({ value }) => {
      const parsed = submitAttendanceInput.safeParse(value);
      if (!parsed.success) {
        const msg = 'Enter a valid 6 to 8 character uppercase code.';
        onValidationError(msg);
        toast.error(msg);
        return;
      }
      onSubmitCode(parsed.data.code);
    },
  });

  function handleCodeChange(next: string) {
    const clean = next.toUpperCase();
    form.setFieldValue('code', clean);
    if (isSessionActive && clean === activeSessionCode) onSubmitCode(clean);
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void form.handleSubmit();
      }}
      className="space-y-4"
    >
      <form.Field name="code">
        {(f) => (
          <OtpFieldRow
            value={f.state.value}
            errors={f.state.meta.errors}
            submitted={form.state.submissionAttempts > 0}
            canSubmit={f.state.value.length >= 6}
            onChange={handleCodeChange}
            onTestSample={() =>
              handleCodeChange(isSessionActive ? activeSessionCode : '000000')
            }
          />
        )}
      </form.Field>
    </form>
  );
}
