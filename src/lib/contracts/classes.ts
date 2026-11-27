import { z } from 'zod';
import { text } from './common';

export const dayOfWeek = z.enum([
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]);

export const schedulePayload = z.strictObject({
  day: dayOfWeek,
  start: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/),
  end: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/),
});

export const createClassInput = z.strictObject({
  name: text(100),
  icon: text(50).default('default'),
  schedules: z.array(schedulePayload).min(1),
});

export const updateClassInput = z.strictObject({
  classId: z.coerce.number().int().positive(),
  name: text(100),
  icon: text(50),
  schedules: z.array(schedulePayload).min(1),
});

export const addSingleStudentInput = z.strictObject({
  name: z.string().trim().min(2, 'Enter the student full name.').max(80),
  email: z.string().trim().email('Enter a valid academic email address.'),
  studentCode: z
    .string()
    .trim()
    .max(24)
    .optional()
    .transform((v) => (v && v.length > 0 ? v.toUpperCase() : undefined)),
  courseCodes: z
    .array(z.string().trim().min(1))
    .min(1, 'Select at least one course to enroll.'),
});

export const bulkStudentsInput = z.strictObject({
  emails: z
    .array(z.string().trim().email('One or more email addresses are invalid.'))
    .min(1, 'Enter at least one student email.'),
  courseCodes: z
    .array(z.string().trim().min(1))
    .min(1, 'Select at least one course to enroll.'),
});
