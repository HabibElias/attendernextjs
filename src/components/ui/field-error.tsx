export function extractFieldError(errors: unknown[]): string | null {
  for (const item of errors) {
    if (!item) continue;
    if (typeof item === 'string') return item;
    if (
      typeof item === 'object' &&
      'message' in item &&
      typeof item.message === 'string'
    ) {
      return item.message;
    }
  }
  return null;
}

export function FormFieldError({
  errors,
  submitted,
  touched,
}: {
  errors: unknown[];
  submitted?: boolean;
  touched?: boolean;
}) {
  if (!submitted && !touched) return null;
  const msg = extractFieldError(errors);
  if (!msg) return null;
  return (
    <p
      role="alert"
      className="text-[12px] font-medium text-[var(--danger-ink)]"
    >
      {msg}
    </p>
  );
}
