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

const timeString = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, {
  message: 'Use 24-hour HH:MM format.',
});

export const schedulePayload = z
  .strictObject({
    day: dayOfWeek,
    start: timeString,
    end: timeString,
  })
  .refine((s) => s.end > s.start, {
    message: 'End time must be after start time.',
    path: ['end'],
  });

export const initialStudentInput = z.strictObject({
  email: z.string().trim().email('Enter a valid academic email address.'),
});

export const createClassInput = z.strictObject({
  code: z
    .string()
    .trim()
    .max(24)
    .optional()
    .transform((v) => (v && v.length > 0 ? v.toUpperCase() : undefined)),
  name: z.string().trim().min(2, 'Enter the course title.').max(100),
  room: z.string().trim().max(40).optional(),
  instructorName: z
    .string()
    .trim()
    .max(80)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined)),
  icon: text(50).default('default'),
  schedules: z
    .array(schedulePayload)
    .min(1, 'Add at least one weekly meeting time.'),
  initialStudent: initialStudentInput.optional(),
  bulkEmails: z
    .array(z.string().trim().email('Invalid email in student list.'))
    .optional(),
});

export const updateClassInput = z.strictObject({
  classId: z.coerce.number().int().positive(),
  code: z
    .string()
    .trim()
    .max(24)
    .optional()
    .transform((v) => (v && v.length > 0 ? v.toUpperCase() : undefined)),
  name: z.string().trim().min(2, 'Enter the course title.').max(100),
  room: z.string().trim().max(40).optional(),
  instructorName: z
    .string()
    .trim()
    .max(80)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined)),
  icon: text(50).default('default'),
  schedules: z
    .array(schedulePayload)
    .min(1, 'Add at least one weekly meeting time.'),
});

export const deleteClassInput = z.strictObject({
  classId: z.coerce.number().int().positive(),
});

export const joinClassInput = z.strictObject({
  courseCode: z
    .string()
    .trim()
    .min(2, 'Enter the course join code.')
    .max(24)
    .transform((v) => v.toUpperCase()),
});

export const createJoinRequestInput = z.strictObject({
  classId: z.coerce.number().int().positive(),
  note: z.string().trim().max(240).optional(),
});

export const reviewJoinRequestInput = z.strictObject({
  requestId: z.string().trim().min(1),
  decision: z.enum(['approved', 'rejected']),
});

const enrollmentTargetShape = {
  courseCodes: z.array(z.string().trim().min(1)).optional(),
  classIds: z.array(z.coerce.number().int().positive()).optional(),
};

function hasEnrollmentTarget(val: {
  courseCodes?: string[];
  classIds?: number[];
}) {
  return (val.classIds?.length ?? 0) > 0 || (val.courseCodes?.length ?? 0) > 0;
}

export const addSingleStudentInput = z
  .strictObject({
    email: z.string().trim().email('Enter a valid academic email address.'),
    ...enrollmentTargetShape,
  })
  .refine(hasEnrollmentTarget, {
    message: 'Select at least one course to enroll.',
    path: ['courseCodes'],
  });

export const bulkStudentsInput = z
  .strictObject({
    emails: z
      .array(
        z.string().trim().email('One or more email addresses are invalid.'),
      )
      .min(1, 'Enter at least one student email.'),
    ...enrollmentTargetShape,
  })
  .refine(hasEnrollmentTarget, {
    message: 'Select at least one course to enroll.',
    path: ['courseCodes'],
  });
