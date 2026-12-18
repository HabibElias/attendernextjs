interface SubmittableForm {
  validate: (cause: 'submit') => unknown;
  handleSubmit: () => Promise<void>;
}

/**
 * Submit a TanStack form whose inputs are wired with `setFieldValue` rather
 * than `<form.Field>`. Without registered field instances, TanStack never
 * re-validates a field after a failed submit, so its stale error blocks every
 * later attempt. Re-running the form-level validator first clears errors that
 * no longer apply.
 */
export async function submitForm(form: SubmittableForm): Promise<void> {
  await form.validate('submit');
  await form.handleSubmit();
}
