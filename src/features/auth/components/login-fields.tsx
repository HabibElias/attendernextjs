'use client';

import Link from 'next/link';
import { FormFieldError } from '@/components/ui/field-error';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/ui/password-input';

export interface LoginDraft {
  email: string;
  password: string;
}

export function DemoButtons({
  onFill,
  disabled,
}: {
  onFill: (type: 'teacher' | 'student') => void;
  disabled: boolean;
}) {
  return (
    <div className="mt-6 pt-5 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
      <span>Demo quick fill:</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onFill('teacher')}
          disabled={disabled}
          className="px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--paper)] font-semibold text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
        >
          Instructor
        </button>
        <button
          type="button"
          onClick={() => onFill('student')}
          disabled={disabled}
          className="px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--paper)] font-semibold text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
        >
          Student
        </button>
      </div>
    </div>
  );
}

export function LoginInputs(props: {
  email: string;
  password: string;
  errors: Record<string, unknown[]>;
  submitted: boolean;
  disabled: boolean;
  onFieldChange: (key: keyof LoginDraft, val: string) => void;
}) {
  const { email, password, errors, submitted, disabled, onFieldChange } = props;
  return (
    <>
      <div className="field">
        <label htmlFor="email" className="field-label">
          Academic Email
        </label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => onFieldChange('email', e.target.value)}
          placeholder="name@university.edu"
          autoComplete="username"
          disabled={disabled}
        />
        <FormFieldError errors={errors.email ?? []} submitted={submitted} />
      </div>
      <div className="field">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="password" className="field-label">
            Password
          </label>
          <Link href="/forgot-password" className="text-link text-[13px]">
            Forgot password?
          </Link>
        </div>
        <PasswordInput
          id="password"
          label="Password"
          value={password}
          onChange={(e) => onFieldChange('password', e.target.value)}
          placeholder="••••••••"
          autoComplete="current-password"
          disabled={disabled}
        />
        <FormFieldError errors={errors.password ?? []} submitted={submitted} />
      </div>
    </>
  );
}
