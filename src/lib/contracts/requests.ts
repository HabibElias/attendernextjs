import { z } from 'zod';
import { text } from './common';

export const excuseCategory = z.enum([
  'medical',
  'academic',
  'personal',
  'other',
]);

export const excuseStatus = z.enum(['pending', 'approved', 'rejected']);
export const attendanceChannel = z.enum(['qr', 'code', 'override']);

export const createExcuseRequestInput = z.strictObject({
  classId: z.coerce.number().int().positive(),
  sessionDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Enter a valid session date (YYYY-MM-DD).'),
  category: excuseCategory,
  reason: z
    .string()
    .trim()
    .min(10, 'Provide at least 10 characters explaining your absence.')
    .max(280),
});

export const reviewExcuseRequestInput = z.strictObject({
  requestId: text(64),
  decision: z.enum(['approved', 'rejected']),
});
