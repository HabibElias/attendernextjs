'use client';

import { useForm } from '@tanstack/react-form';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowRightStroke } from '@lineiconshq/free-icons';
import { loginInput } from '@/lib/contracts/auth';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import { loginAction } from '../actions/auth-actions';
import { DemoButtons, LoginInputs, type LoginDraft } from './login-fields';
import { MfaChallengeForm } from './mfa-challenge-form';
import { submitForm } from '@/lib/forms/submit-form';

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

function handleLoginError(
  error: { code: string; message: string },
  email: string,
  router: ReturnType<typeof useRouter>,
) {
  toast.error(error.message);
  if (error.code === 'EMAIL_NOT_VERIFIED') {
    sessionStorage.setItem('attender:pending-email', email);
    router.push('/check-email');
  }
}

export function LoginForm() {
  const router = useRouter();
  const [mfaStep, setMfaStep] = useState(false);
  const form = useForm({
    defaultValues: { email: '', password: '' },
    validators: { onSubmit: zodFormValidator<LoginDraft>(loginInput) },
    onSubmit: async ({ value }) => {
      const res = await loginAction(value);
      if (res.error) return handleLoginError(res.error, value.email, router);
      if (res.data.mfaRequired) return setMfaStep(true);
      toast.success('Signed in to Attender.');
      if (res.data.redirectUrl) router.push(res.data.redirectUrl);
    },
  });

  if (mfaStep) {
    return <MfaChallengeForm onCancel={() => setMfaStep(false)} />;
  }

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
        void submitForm(form);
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
