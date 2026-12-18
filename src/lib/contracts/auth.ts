import { z } from 'zod';
import { email, text, userRole } from './common';
import { strongPassword } from './password-policy';

const captchaToken = z.string().max(4096).optional();
const mfaCode = z
  .string()
  .trim()
  .min(6, 'Enter the 6-digit code or a backup code.')
  .max(16);
const linkToken = z.string().trim().min(16).max(256);

export const loginInput = z.strictObject({
  email,
  password: z.string().min(1, 'Enter your password.').max(128),
});

export const signupInput = z.strictObject({
  email,
  password: strongPassword,
  fullName: text(120),
  captchaToken,
});

export const mfaLoginInput = z.strictObject({
  mfaToken: z.string().min(1).max(4096),
  code: mfaCode,
});

export const verifyEmailInput = z.strictObject({ token: linkToken });

export const emailRequestInput = z.strictObject({ email, captchaToken });

export const resetPasswordInput = z.strictObject({
  token: linkToken,
  password: strongPassword,
  mfaCode: z.string().trim().max(16).optional(),
});

export const changePasswordInput = z.strictObject({
  currentPassword: z.string().min(1, 'Enter your current password.').max(128),
  newPassword: strongPassword,
});

export const mfaCodeInput = z.strictObject({ code: mfaCode });

export const mfaDisableInput = z.strictObject({
  password: z.string().min(1, 'Enter your password.').max(128),
  code: mfaCode,
});

export const authSession = z.object({
  userId: z.string(),
  email: z.string(),
  role: userRole.nullable(),
  profileComplete: z.boolean(),
});
