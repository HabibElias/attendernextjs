import 'server-only';
import type { ActionFieldError } from './errors';

/** Security codes from the Go API that are safe to show and act on in the UI. */
const PASSTHROUGH_CODES = new Set([
  'EMAIL_NOT_VERIFIED',
  'ACCOUNT_LOCKED',
  'ACCOUNT_DISABLED',
  'MFA_REQUIRED',
  'INVALID_MFA_CODE',
  'INVALID_TOKEN',
  'CAPTCHA_FAILED',
  'SEPARATION_OF_DUTIES',
  'RATE_LIMITED',
]);

export function mapStatusCode(status: number, envelopeCode?: string): string {
  if (envelopeCode && PASSTHROUGH_CODES.has(envelopeCode)) return envelopeCode;
  const table: Record<number, string> = {
    401: 'UNAUTHENTICATED',
    403: 'FORBIDDEN',
    404: 'NOT_FOUND',
    409: 'CONFLICT',
    429: 'RATE_LIMITED',
    503: 'SERVICE_UNAVAILABLE',
  };
  if (table[status]) return table[status];
  if (status === 400 || status === 422) {
    return envelopeCode === 'CONFLICT' ? 'CONFLICT' : 'VALIDATION_FAILED';
  }
  return 'INTERNAL_ERROR';
}

export function safeMessage(status: number, rawMessage?: string): string {
  if (status >= 500) return 'The request could not be completed.';
  const cleaned = rawMessage?.trim();
  if (cleaned && cleaned.length <= 180) return cleaned;
  const fallback: Record<number, string> = {
    401: 'Please sign in to continue.',
    403: 'Permission denied.',
    404: 'Resource not found.',
    409: 'Conflict with existing state.',
    429: 'Too many attempts. Wait a moment and try again.',
  };
  return fallback[status] ?? 'Check your request and try again.';
}

export function mapFieldErrors(
  errors?: { field: string; message: string }[],
): ActionFieldError[] {
  if (!errors?.length) return [];
  return errors.map((entry) => ({
    field: entry.field || 'form',
    code: 'INVALID_VALUE',
    message: entry.message,
  }));
}
