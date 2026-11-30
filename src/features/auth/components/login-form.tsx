'use client';

import { useForm } from '@tanstack/react-form';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowRightStroke } from '@lineiconshq/free-icons';
import { FormFieldError } from '@/components/ui/field-error';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/ui/password-input';
import { loginInput } from '@/lib/contracts/auth';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import { loginAction } from '../actions/auth-actions';

interface LoginDraft {
  email: string;
  password: string;
}

function DemoButtons({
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

function LoginInputs(props: {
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
          disabled={disabled}
        />
        <FormFieldError errors={errors.email ?? []} submitted={submitted} />
      </div>
      <div className="field">
        <label htmlFor="password" className="field-label">
          Password
        </label>
        <PasswordInput
          id="password"
          label="Password"
          value={password}
          onChange={(e) => onFieldChange('password', e.target.value)}
          placeholder="••••••••"
          disabled={disabled}
        />
        <FormFieldError errors={errors.password ?? []} submitted={submitted} />
      </div>
    </>
  );
}

function LoginSubmitBlock(props: {
  values: LoginDraft;
  errors: Record<string, unknown[]>;
  submitted: boolean;
  submitting: boolean;
  onFieldChange: (k: keyof LoginDraft, v: string) => void;
  onFillDemo: (type: 'teacher' | 'student') => void;
}) {
  const { values, errors, submitted, submitting, onFieldChange, onFillDemo } =
    props;
  return (
    <>
      <LoginInputs
        email={values.email}
        password={values.password}
        errors={errors}
        submitted={submitted}
        disabled={submitting}
        onFieldChange={onFieldChange}
      />
      <button
        type="submit"
        disabled={submitting}
        className="landing-btn-solid w-full mt-4"
      >
        <span>{submitting ? 'Signing in...' : 'Sign In'}</span>
        <Lineicons icon={ArrowRightStroke} size={16} />
      </button>
      <DemoButtons onFill={onFillDemo} disabled={submitting} />
    </>
  );
}

function selectLoginView(s: {
  values: LoginDraft;
  fieldMeta: Record<string, { errors?: unknown[] } | undefined>;
  submissionAttempts: number;
  isSubmitting: boolean;
}) {
  return {
    values: s.values,
    errors: {
      email: s.fieldMeta.email?.errors ?? [],
      password: s.fieldMeta.password?.errors ?? [],
    },
    submitted: s.submissionAttempts > 0,
    submitting: s.isSubmitting,
  };
}

export function LoginForm() {
  const router = useRouter();
  const form = useForm({
    defaultValues: { email: '', password: '' },
    validators: { onSubmit: zodFormValidator<LoginDraft>(loginInput) },
    onSubmit: async ({ value }) => {
      const res = await loginAction(value);
      if (res.error) return void toast.error(res.error.message);
      toast.success('Signed in to Attender.');
      if (res.data?.redirectUrl) router.push(res.data.redirectUrl);
    },
  });

  function fillDemo(type: 'teacher' | 'student') {
    const email =
      type === 'teacher' ? 'teacher@attender.com' : 'student@attender.com';
    const pass = type === 'teacher' ? 'TeacherPass123!' : 'StudentPass123!';
    form.setFieldValue('email', email);
    form.setFieldValue('password', pass);
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void form.handleSubmit();
      }}
      noValidate
    >
      <form.Subscribe selector={selectLoginView}>
        {({ values, errors, submitted, submitting }) => (
          <LoginSubmitBlock
            values={values}
            errors={errors}
            submitted={submitted}
            submitting={submitting}
            onFieldChange={(k, v) => form.setFieldValue(k, v)}
            onFillDemo={fillDemo}
          />
        )}
      </form.Subscribe>
      <p className="auth-footer">
        Don&apos;t have an account?{' '}
        <Link href="/signup" className="text-link">
          Create account
        </Link>
      </p>
    </form>
  );
}
