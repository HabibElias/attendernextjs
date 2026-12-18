import type { ReactNode } from 'react';
import { FormFieldError } from './field-error';

/** Label + control + error message, matching the auth field styling. */
export function FormField({
  id,
  label,
  errors,
  submitted,
  hint,
  children,
}: {
  id: string;
  label: string;
  errors?: unknown[];
  submitted?: boolean;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
      {hint ? <p className="text-[12px] text-[var(--muted)]">{hint}</p> : null}
      <FormFieldError errors={errors ?? []} submitted={submitted} />
    </div>
  );
}
