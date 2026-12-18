'use client';

import { FormFieldError } from '@/components/ui/field-error';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/ui/password-input';
import { PasswordStrength } from '@/components/ui/password-strength';

export interface SignupDraft {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export function SignupIdentityInputs(props: {
  values: SignupDraft;
  errors: Record<string, unknown[]>;
  submitted: boolean;
  disabled: boolean;
  onPatch: (k: keyof SignupDraft, v: string) => void;
}) {
  const { values, errors, submitted, disabled, onPatch } = props;
  return (
    <>
      <div className="field">
        <label htmlFor="fullName" className="field-label">
          Full Name
        </label>
        <Input
          id="fullName"
          value={values.fullName}
          onChange={(e) => onPatch('fullName', e.target.value)}
          placeholder="e.g. Dr. Jane Smith"
          disabled={disabled}
        />
        <FormFieldError errors={errors.fullName ?? []} submitted={submitted} />
      </div>
      <div className="field">
        <label htmlFor="email" className="field-label">
          Academic Email
        </label>
        <Input
          id="email"
          type="email"
          value={values.email}
          onChange={(e) => onPatch('email', e.target.value)}
          placeholder="name@university.edu"
          disabled={disabled}
        />
        <FormFieldError errors={errors.email ?? []} submitted={submitted} />
      </div>
    </>
  );
}

export function SignupSecretInputs(props: {
  values: SignupDraft;
  errors: Record<string, unknown[]>;
  submitted: boolean;
  disabled: boolean;
  onPatch: (k: keyof SignupDraft, v: string) => void;
}) {
  const { values, errors, submitted, disabled, onPatch } = props;
  return (
    <>
      <div className="field">
        <label htmlFor="pass" className="field-label">
          Password
        </label>
        <PasswordInput
          id="pass"
          label="Password"
          value={values.password}
          onChange={(e) => onPatch('password', e.target.value)}
          placeholder="••••••••"
          disabled={disabled}
        />
        <PasswordStrength value={values.password} />
        <FormFieldError errors={errors.password ?? []} submitted={submitted} />
      </div>
      <div className="field">
        <label htmlFor="confirm" className="field-label">
          Confirm Password
        </label>
        <PasswordInput
          id="confirm"
          label="Confirm Password"
          value={values.confirmPassword}
          onChange={(e) => onPatch('confirmPassword', e.target.value)}
          placeholder="••••••••"
          disabled={disabled}
        />
        <FormFieldError
          errors={errors.confirmPassword ?? []}
          submitted={submitted}
        />
      </div>
    </>
  );
}
