'use client';

import { useForm } from '@tanstack/react-form';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';
import { StateMessage } from '@/components/ui/state-message';
import { strongPassword } from '@/lib/contracts/password-policy';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import { resetPasswordAction } from '../actions/recovery-actions';
import { ResetPasswordFields, type ResetDraft } from './reset-password-fields';
import { submitForm } from '@/lib/forms/submit-form';

const schema = z
  .object({
    password: strongPassword,
    confirm: z.string(),
    mfaCode: z.string(),
  })
  .refine((v) => v.password === v.confirm, {
    message: 'Passwords do not match.',
    path: ['confirm'],
  });

function ResultState({ done }: { done: string | null }) {
  return (
    <StateMessage
      tone={done ? 'success' : 'danger'}
      role={done ? 'status' : 'alert'}
      title={done ? 'Password updated' : 'Reset link is incomplete'}
      body={done ?? 'Request a new reset link and open it from your email.'}
      action={
        <Link
          href={done ? '/login' : '/forgot-password'}
          className="button button-primary min-h-[44px] px-5"
        >
          {done ? 'Sign in' : 'Request new link'}
        </Link>
      }
    />
  );
}

function selectView(s: {
  values: ResetDraft;
  fieldMeta: Record<string, { errors?: unknown[] } | undefined>;
  submissionAttempts: number;
  isSubmitting: boolean;
}) {
  const errors: Record<string, unknown[]> = {};
  for (const key of ['password', 'confirm', 'mfaCode']) {
    errors[key] = s.fieldMeta[key]?.errors ?? [];
  }
  return {
    values: s.values,
    errors,
    submitted: s.submissionAttempts > 0,
    busy: s.isSubmitting,
  };
}

export function ResetPasswordForm({ token }: { token: string | null }) {
  const [done, setDone] = useState<string | null>(null);
  const form = useForm({
    defaultValues: { password: '', confirm: '', mfaCode: '' },
    validators: { onSubmit: zodFormValidator<ResetDraft>(schema) },
    onSubmit: async ({ value }) => {
      const res = await resetPasswordAction({
        token,
        password: value.password,
        mfaCode: value.mfaCode || undefined,
      });
      if (res.error) return void toast.error(res.error.message);
      setDone(res.data.message);
    },
  });
  if (!token || done) return <ResultState done={done} />;
  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        void submitForm(form);
      }}
    >
      <form.Subscribe selector={selectView}>
        {({ values, errors, submitted, busy }) => (
          <>
            <ResetPasswordFields
              values={values}
              errors={errors}
              submitted={submitted}
              onChange={(k, v) => form.setFieldValue(k, v)}
            />
            <button
              type="submit"
              disabled={busy}
              className="landing-btn-solid w-full"
            >
              {busy ? 'Updating…' : 'Set new password'}
            </button>
          </>
        )}
      </form.Subscribe>
    </form>
  );
}
