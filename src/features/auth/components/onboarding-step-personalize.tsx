'use client';

import { useForm } from '@tanstack/react-form';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowLeftStroke, ArrowRightStroke } from '@lineiconshq/free-icons';
import { z } from 'zod';
import { FormFieldError } from '@/components/ui/field-error';
import { Input } from '@/components/ui/input';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import { ROLE_CAPABILITIES } from '@/lib/mock/onboarding-options';
import type { AppRole } from '@/lib/types/attender';
import { resolveOnboardingIcon } from './onboarding-illustration';

const deptSchema = z.object({
  department: z
    .string()
    .trim()
    .min(2, 'Enter your department or program.')
    .max(80),
});

function CapabilityRow({
  title,
  description,
  iconKey,
}: {
  title: string;
  description: string;
  iconKey: (typeof ROLE_CAPABILITIES)['teacher'][number]['icon'];
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[var(--line)] bg-[var(--paper)]/70 p-3.5">
      <span className="w-9 h-9 rounded-lg bg-[var(--primary-subtle)] text-[var(--primary)] flex items-center justify-center shrink-0">
        <Lineicons icon={resolveOnboardingIcon(iconKey)} size={17} />
      </span>
      <div className="min-w-0">
        <h2 className="font-heading text-[14px] font-semibold text-[var(--ink)]">
          {title}
        </h2>
        <p className="text-[12.5px] text-[var(--muted)] leading-relaxed mt-0.5">
          {description}
        </p>
      </div>
    </div>
  );
}

function FeaturesFooter({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3 pt-2">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-[13px] font-heading font-semibold text-[var(--muted)] hover:text-[var(--ink)]"
      >
        <Lineicons icon={ArrowLeftStroke} size={15} />
        <span>Back</span>
      </button>
      <button type="submit" className="landing-btn-solid min-w-[160px]">
        <span>Continue</span>
        <Lineicons icon={ArrowRightStroke} size={15} />
      </button>
    </div>
  );
}

function FeaturesHeading({ role }: { role: AppRole }) {
  return (
    <div>
      <h2 className="font-heading font-bold text-[22px] sm:text-[26px] text-[var(--ink)] tracking-[-0.015em]">
        What you get in {role === 'teacher' ? 'Instructor' : 'Student'} mode
      </h2>
      <p className="text-[14px] text-[var(--muted)] mt-1">
        Your workspace comes ready with these tools out of the box.
      </p>
    </div>
  );
}

export function OnboardingStepFeatures(props: {
  role: AppRole;
  department: string;
  onContinue: (department: string) => void;
  onBack: () => void;
}) {
  const { role, department, onContinue, onBack } = props;
  const form = useForm({
    defaultValues: { department },
    validators: {
      onSubmit: zodFormValidator<{ department: string }>(deptSchema),
    },
    onSubmit: ({ value }) => onContinue(value.department.trim()),
  });
  const capabilities = ROLE_CAPABILITIES[role];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void form.handleSubmit();
      }}
      className="space-y-4"
    >
      <FeaturesHeading role={role} />
      <div className="space-y-2.5">
        {capabilities.map((cap) => (
          <CapabilityRow
            key={cap.title}
            title={cap.title}
            description={cap.description}
            iconKey={cap.icon}
          />
        ))}
      </div>
      <form.Field name="department">
        {(f) => (
          <label className="block space-y-1.5">
            <span className="field-label">Department / Academic Program</span>
            <Input
              value={f.state.value}
              onChange={(e) => f.handleChange(e.target.value)}
              placeholder={
                role === 'teacher'
                  ? 'Department of Computer Science'
                  : 'B.Sc. Computer Science'
              }
            />
            <FormFieldError
              errors={f.state.meta.errors}
              submitted={form.state.submissionAttempts > 0}
            />
          </label>
        )}
      </form.Field>
      <FeaturesFooter onBack={onBack} />
    </form>
  );
}
