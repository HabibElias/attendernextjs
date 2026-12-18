import { z } from 'zod';

export const PASSWORD_MIN_LENGTH = 12;

export interface PasswordRule {
  id: string;
  label: string;
  test: (value: string) => boolean;
}

/** Mirrors the Go policy; the breached-list check runs server-side only. */
export const PASSWORD_RULES: PasswordRule[] = [
  {
    id: 'length',
    label: `At least ${PASSWORD_MIN_LENGTH} characters`,
    test: (v) => [...v].length >= PASSWORD_MIN_LENGTH,
  },
  { id: 'upper', label: 'An uppercase letter', test: (v) => /\p{Lu}/u.test(v) },
  { id: 'lower', label: 'A lowercase letter', test: (v) => /\p{Ll}/u.test(v) },
  { id: 'digit', label: 'A number', test: (v) => /\p{Nd}/u.test(v) },
  {
    id: 'symbol',
    label: 'A symbol',
    test: (v) => /[^\p{L}\p{Nd}]/u.test(v),
  },
  {
    id: 'repeat',
    label: 'No character repeated 4+ times in a row',
    test: (v) => v.length > 0 && !/(.)\1{3,}/u.test(v),
  },
];

export function passwordScore(value: string) {
  return PASSWORD_RULES.filter((rule) => rule.test(value)).length;
}

export const strongPassword = z
  .string()
  .max(128, 'Use at most 128 characters.')
  .superRefine((value, ctx) => {
    const failed = PASSWORD_RULES.find((rule) => !rule.test(value));
    if (failed) {
      ctx.addIssue({
        code: 'custom',
        message: `Password needs: ${failed.label.toLowerCase()}.`,
      });
    }
  });
