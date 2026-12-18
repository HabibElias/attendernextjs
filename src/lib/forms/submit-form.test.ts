import { FormApi } from '@tanstack/react-form';
import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { submitForm } from './submit-form';
import { zodFormValidator } from './zod-validator';

type Draft = { password: string; confirm: string };

const schema = z
  .object({ password: z.string().min(1), confirm: z.string().min(1) })
  .refine((v) => v.password === v.confirm, {
    message: 'Passwords do not match.',
    path: ['confirm'],
  });

function makeForm(onSubmit: () => void) {
  const form = new FormApi({
    defaultValues: { password: '', confirm: '' } as Draft,
    validators: { onSubmit: zodFormValidator<Draft>(schema) },
    onSubmit,
  });
  form.mount();
  return form;
}

describe('submitForm', () => {
  it('recovers after a failed submit once the values are fixed', async () => {
    const onSubmit = vi.fn();
    const form = makeForm(onSubmit);
    form.setFieldValue('password', 'a');
    form.setFieldValue('confirm', 'b');
    await submitForm(form);
    expect(onSubmit).not.toHaveBeenCalled();
    expect(form.getFieldMeta('confirm')?.errors).toContain(
      'Passwords do not match.',
    );

    form.setFieldValue('confirm', 'a');
    await submitForm(form);
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(form.getFieldMeta('confirm')?.errors ?? []).toHaveLength(0);
  });
});
