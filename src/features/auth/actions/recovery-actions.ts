'use server';

import {
  emailRequestInput,
  resetPasswordInput,
  verifyEmailInput,
} from '@/lib/contracts/auth';
import { actionResult } from '@/server/actions/result';
import { goRequest } from '@/server/dal/go-client';

interface GoMessage {
  message: string;
}

function publicPost(path: string, body: unknown) {
  return goRequest<GoMessage>(path, {
    method: 'POST',
    body,
    auth: false,
    retryOn401: false,
  });
}

export async function verifyEmailAction(payload: unknown) {
  return actionResult(async () =>
    publicPost('/auth/verify-email', verifyEmailInput.parse(payload)),
  );
}

export async function resendVerificationAction(payload: unknown) {
  return actionResult(async () =>
    publicPost('/auth/verify-email/resend', emailRequestInput.parse(payload)),
  );
}

export async function forgotPasswordAction(payload: unknown) {
  return actionResult(async () =>
    publicPost('/auth/password/forgot', emailRequestInput.parse(payload)),
  );
}

export async function resetPasswordAction(payload: unknown) {
  return actionResult(async () =>
    publicPost('/auth/password/reset', resetPasswordInput.parse(payload)),
  );
}
