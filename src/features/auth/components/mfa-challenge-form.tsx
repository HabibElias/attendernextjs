'use client';

import { useForm } from '@tanstack/react-form';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { mfaCodeInput } from '@/lib/contracts/auth';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import { verifyMfaLoginAction } from '../actions/auth-actions';

function ChallengeIntro({ useBackup }: { useBackup: boolean }) {
  return (
    <div className="rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--paper)] p-4">
      <p className="font-heading text-[15px] font-semibold text-[var(--ink)]">
        Two-step verification
      </p>
      <p className="mt-1 text-[13px] text-[var(--muted)]">
        {useBackup
          ? 'Enter one of the backup codes you saved. Each code works once.'
          : 'Open your authenticator app and enter the 6-digit code for Attender.'}
      </p>
    </div>
  );
}

function ChallengeLinks(props: {
  useBackup: boolean;
  onToggle: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="flex flex-wrap justify-between gap-2 text-[13px]">
      <button type="button" className="text-link" onClick={props.onToggle}>
        {props.useBackup ? 'Use authenticator code' : 'Use a backup code'}
      </button>
      <button type="button" className="text-link" onClick={props.onCancel}>
        Back to sign in
      </button>
    </div>
  );
}

function useChallengeForm(onCancel: () => void) {
  const router = useRouter();
  return useForm({
    defaultValues: { code: '' },
    validators: { onSubmit: zodFormValidator<{ code: string }>(mfaCodeInput) },
    onSubmit: async ({ value }) => {
      const res = await verifyMfaLoginAction(value);
      if (res.error) {
        toast.error(res.error.message);
        if (res.error.code === 'UNAUTHENTICATED') onCancel();
        return;
      }
      toast.success('Signed in to Attender.');
      router.push(res.data.redirectUrl);
    },
  });
}

/** Second sign-in step: authenticator code or a one-time backup code. */
export function MfaChallengeForm({ onCancel }: { onCancel: () => void }) {
  const [useBackup, setUseBackup] = useState(false);
  const form = useChallengeForm(onCancel);
  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        void form.handleSubmit();
      }}
    >
      <ChallengeIntro useBackup={useBackup} />
      <form.Field name="code">
        {(field) => (
          <FormField
            id="mfa-code"
            label={useBackup ? 'Backup code' : 'Authentication code'}
            errors={field.state.meta.errors}
            submitted={form.state.submissionAttempts > 0}
          >
            <Input
              id="mfa-code"
              autoFocus
              autoComplete="one-time-code"
              inputMode={useBackup ? 'text' : 'numeric'}
              placeholder={useBackup ? 'xxxx-xxxx' : '123456'}
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              className="text-center font-heading text-[18px] tracking-[0.3em]"
            />
          </FormField>
        )}
      </form.Field>
      <form.Subscribe selector={(s) => s.isSubmitting}>
        {(busy) => (
          <button
            type="submit"
            disabled={busy}
            className="landing-btn-solid w-full"
          >
            {busy ? 'Verifying…' : 'Verify and sign in'}
          </button>
        )}
      </form.Subscribe>
      <ChallengeLinks
        useBackup={useBackup}
        onToggle={() => setUseBackup((v) => !v)}
        onCancel={onCancel}
      />
    </form>
  );
}
