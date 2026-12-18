'use client';

import { useForm } from '@tanstack/react-form';
import { toast } from 'sonner';
import { FormField } from '@/components/ui/form-field';
import { Panel } from '@/components/ui/panel';
import { PasswordInput } from '@/components/ui/password-input';
import { PasswordStrength } from '@/components/ui/password-strength';
import { changePasswordInput } from '@/lib/contracts/auth';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import { changePasswordAction } from '../actions/account-actions';
import { submitForm } from '@/lib/forms/submit-form';

type Draft = { currentPassword: string; newPassword: string };

function selectView(s: {
  values: Draft;
  fieldMeta: Record<string, { errors?: unknown[] } | undefined>;
  submissionAttempts: number;
  isSubmitting: boolean;
}) {
  return {
    values: s.values,
    currentErrors: s.fieldMeta.currentPassword?.errors ?? [],
    newErrors: s.fieldMeta.newPassword?.errors ?? [],
    submitted: s.submissionAttempts > 0,
    busy: s.isSubmitting,
  };
}

function useChangePasswordForm() {
  return useForm({
    defaultValues: { currentPassword: '', newPassword: '' },
    validators: { onSubmit: zodFormValidator<Draft>(changePasswordInput) },
    onSubmit: async ({ value, formApi }) => {
      const res = await changePasswordAction(value);
      if (res.error) {
        const field = res.error.details?.fields[0];
        return void toast.error(field?.message ?? res.error.message);
      }
      toast.success(res.data.message);
      formApi.reset();
    },
  });
}

type View = ReturnType<typeof selectView>;

function ChangePasswordFields(props: {
  view: View;
  onChange: (key: keyof Draft, value: string) => void;
}) {
  const { view, onChange } = props;
  return (
    <>
      <FormField
        id="currentPassword"
        label="Current password"
        errors={view.currentErrors}
        submitted={view.submitted}
      >
        <PasswordInput
          id="currentPassword"
          label="current password"
          autoComplete="current-password"
          value={view.values.currentPassword}
          onChange={(e) => onChange('currentPassword', e.target.value)}
        />
      </FormField>
      <FormField
        id="newPassword"
        label="New password"
        errors={view.newErrors}
        submitted={view.submitted}
      >
        <PasswordInput
          id="newPassword"
          label="new password"
          autoComplete="new-password"
          value={view.values.newPassword}
          onChange={(e) => onChange('newPassword', e.target.value)}
        />
        <PasswordStrength value={view.values.newPassword} />
      </FormField>
    </>
  );
}

export function ChangePasswordForm() {
  const form = useChangePasswordForm();
  return (
    <Panel
      title="Password"
      description="Changing your password signs out every other device."
    >
      <form
        noValidate
        className="grid items-start gap-4 md:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          void submitForm(form);
        }}
      >
        <form.Subscribe selector={selectView}>
          {(view) => (
            <>
              <ChangePasswordFields
                view={view}
                onChange={(k, v) => form.setFieldValue(k, v)}
              />
              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={view.busy}
                  className="button button-primary min-h-[44px] px-5"
                >
                  {view.busy ? 'Updating…' : 'Update password'}
                </button>
              </div>
            </>
          )}
        </form.Subscribe>
      </form>
    </Panel>
  );
}
