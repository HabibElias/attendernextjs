'use client';

import { useForm } from '@tanstack/react-form';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { StateMessage } from '@/components/ui/state-message';
import { TurnstileWidget } from '@/components/ui/turnstile-widget';
import { emailRequestInput } from '@/lib/contracts/auth';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import { forgotPasswordAction } from '../actions/recovery-actions';

const schema = emailRequestInput.pick({ email: true });

function SentState({ message }: { message: string }) {
  return (
    <StateMessage
      tone="success"
      role="status"
      title="Check your inbox"
      body={`${message} The link is valid for 30 minutes.`}
      action={
        <Link href="/login" className="text-link">
          Back to sign in
        </Link>
      }
    />
  );
}

function useForgotForm(captchaToken: string, onSent: (m: string) => void) {
  return useForm({
    defaultValues: { email: '' },
    validators: { onSubmit: zodFormValidator<{ email: string }>(schema) },
    onSubmit: async ({ value }) => {
      if (!captchaToken) {
        return void toast.error('Complete the human verification first.');
      }
      const res = await forgotPasswordAction({ ...value, captchaToken });
      if (res.error) return void toast.error(res.error.message);
      onSent(res.data.message);
    },
  });
}

export function ForgotPasswordForm() {
  const [captchaToken, setCaptchaToken] = useState('');
  const [sent, setSent] = useState<string | null>(null);
  const form = useForgotForm(captchaToken, setSent);
  if (sent) return <SentState message={sent} />;
  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.Field name="email">
        {(field) => (
          <FormField
            id="email"
            label="Academic Email"
            errors={field.state.meta.errors}
            submitted={form.state.submissionAttempts > 0}
          >
            <Input
              id="email"
              type="email"
              autoComplete="username"
              placeholder="name@university.edu"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
            />
          </FormField>
        )}
      </form.Field>
      <TurnstileWidget action="password_reset" onToken={setCaptchaToken} />
      <form.Subscribe selector={(s) => s.isSubmitting}>
        {(busy) => (
          <button
            type="submit"
            disabled={busy}
            className="landing-btn-solid w-full"
          >
            {busy ? 'Sending…' : 'Send reset link'}
          </button>
        )}
      </form.Subscribe>
      <p className="auth-footer">
        Remembered it?{' '}
        <Link href="/login" className="text-link">
          Sign in
        </Link>
      </p>
    </form>
  );
}
