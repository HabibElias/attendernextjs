import { z } from 'zod';
import { id, userRole } from './common';

export const profileRecord = z.object({
  id,
  role: userRole,
});

export const setupProfileInput = z.strictObject({
  userId: id,
  role: userRole,
});

export const updateProfileInput = z.strictObject({
  fullName: z.string().trim().min(2, 'Enter at least 2 characters.').max(80),
  email: z.string().trim().email('Enter a valid academic email address.'),
  department: z
    .string()
    .trim()
    .min(2, 'Enter a department or program name.')
    .max(80),
});
