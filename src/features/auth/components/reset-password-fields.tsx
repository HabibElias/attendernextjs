'use client';

import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/ui/password-input';
import { PasswordStrength } from '@/components/ui/password-strength';

export type ResetDraft = { password: string; confirm: string; mfaCode: string };

export function ResetPasswordFields(props: {
  values: ResetDraft;
  errors: Record<string, unknown[]>;
  submitted: boolean;
  onChange: (key: keyof ResetDraft, value: string) => void;
}) {
  const { values, errors, submitted, onChange } = props;
  return (
    <>
      <FormField
        id="password"
        label="New password"
        errors={errors.password}
        submitted={submitted}
      >
        <PasswordInput
          id="password"
          label="new password"
          autoComplete="new-password"
          value={values.password}
          onChange={(e) => onChange('password', e.target.value)}
        />
        <PasswordStrength value={values.password} />
      </FormField>
      <FormField
        id="confirm"
        label="Confirm new password"
        errors={errors.confirm}
        submitted={submitted}
      >
        <PasswordInput
          id="confirm"
          label="password confirmation"
          autoComplete="new-password"
          value={values.confirm}
          onChange={(e) => onChange('confirm', e.target.value)}
        />
      </FormField>
      <FormField
        id="mfaCode"
        label="Authenticator or backup code"
        hint="Required only if two-step verification is on."
        errors={errors.mfaCode}
        submitted={submitted}
      >
        <Input
          id="mfaCode"
          autoComplete="one-time-code"
          value={values.mfaCode}
          onChange={(e) => onChange('mfaCode', e.target.value)}
        />
      </FormField>
    </>
  );
}
