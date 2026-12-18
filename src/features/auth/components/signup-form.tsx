'use client';

import { useForm } from '@tanstack/react-form';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { z } from 'zod';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowRightStroke } from '@lineiconshq/free-icons';
import { TurnstileWidget } from '@/components/ui/turnstile-widget';
import { signupInput } from '@/lib/contracts/auth';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import { writeOnboardingSeed } from '@/lib/mock/onboarding-store';
import { signupAction } from '../actions/auth-actions';
import {
  SignupIdentityInputs,
  SignupSecretInputs,
  type SignupDraft,
} from './signup-fields';
import { submitForm } from '@/lib/forms/submit-form';

const signupFormSchema = signupInput
  .omit({ captchaToken: true })
  .extend({ confirmPassword: z.string().min(1, 'Confirm your password.') })
  .refine((v) => v.password === v.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

function selectSignupView(s: {
  values: SignupDraft;
  fieldMeta: Record<string, { errors?: unknown[] } | undefined>;
  submissionAttempts: number;
  isSubmitting: boolean;
}) {
  return {
    values: s.values,
    errors: {
      fullName: s.fieldMeta.fullName?.errors ?? [],
      email: s.fieldMeta.email?.errors ?? [],
      password: s.fieldMeta.password?.errors ?? [],
      confirmPassword: s.fieldMeta.confirmPassword?.errors ?? [],
    },
    submitted: s.submissionAttempts > 0,
    submitting: s.isSubmitting,
  };
}

function SignupSubmitBlock(props: {
  values: SignupDraft;
  errors: Record<string, unknown[]>;
  submitted: boolean;
  submitting: boolean;
  onPatch: (k: keyof SignupDraft, v: string) => void;
}) {
  const { values, errors, submitted, submitting, onPatch } = props;
  return (
    <>
      <SignupIdentityInputs
        values={values}
        errors={errors}
        submitted={submitted}
        disabled={submitting}
        onPatch={onPatch}
      />
      <SignupSecretInputs
        values={values}
        errors={errors}
        submitted={submitted}
        disabled={submitting}
        onPatch={onPatch}
      />
      <button
        type="submit"
        disabled={submitting}
        className="landing-btn-solid w-full mt-4"
      >
        <span>{submitting ? 'Creating Account...' : 'Create Account'}</span>
        <Lineicons icon={ArrowRightStroke} size={16} />
      </button>
    </>
  );
}

export function SignupForm() {
  const router = useRouter();
  const [captchaToken, setCaptchaToken] = useState('');
  const form = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validators: { onSubmit: zodFormValidator<SignupDraft>(signupFormSchema) },
    onSubmit: async ({ value }) => {
      if (!captchaToken) {
        return void toast.error('Complete the human verification first.');
      }
      const res = await signupAction({
        fullName: value.fullName,
        email: value.email,
        password: value.password,
        captchaToken,
      });
      if (res.error) return void toast.error(res.error.message);
      writeOnboardingSeed({ fullName: value.fullName, email: value.email });
      sessionStorage.setItem('attender:pending-email', value.email);
      router.push(res.data.redirectUrl);
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void submitForm(form);
      }}
      noValidate
    >
      <form.Subscribe selector={selectSignupView}>
        {({ values, errors, submitted, submitting }) => (
          <SignupSubmitBlock
            values={values}
            errors={errors}
            submitted={submitted}
            submitting={submitting}
            onPatch={(k, v) => form.setFieldValue(k, v)}
          />
        )}
      </form.Subscribe>
      <div className="mt-4">
        <TurnstileWidget action="signup" onToken={setCaptchaToken} />
      </div>
      <p className="auth-footer">
        Already have an account?{' '}
        <Link href="/login" className="text-link">
          Sign In
        </Link>
      </p>
    </form>
  );
}
