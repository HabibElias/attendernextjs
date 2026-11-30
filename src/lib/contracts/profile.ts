import { z } from 'zod';
import { initialStudentInput, schedulePayload } from './classes';
import { id, userRole } from './common';

export const ONBOARDING_GOALS = [
  'fast-qr',
  'at-risk-alerts',
  'excuse-review',
  'instant-checkin',
  'standing-goal',
  'weekly-schedule',
] as const;

export const WORKFLOW_PREFERENCES = [
  'strict-geofence',
  'flexible-lecture',
  'camera-qr',
  'backup-code',
] as const;

export type OnboardingGoal = (typeof ONBOARDING_GOALS)[number];
export type WorkflowPreference = (typeof WORKFLOW_PREFERENCES)[number];

export const profileRecord = z.object({
  id,
  role: userRole,
});

export const onboardingCourseInput = z.strictObject({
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
  schedules: z
    .array(schedulePayload)
    .min(1, 'Add at least one weekly meeting time.'),
  initialStudent: initialStudentInput.optional(),
  bulkEmails: z
    .array(z.string().trim().email('Invalid email in student list.'))
    .optional(),
});

export const setupProfileInput = z.strictObject({
  userId: z.string().trim().max(64).optional(),
  role: userRole,
  goal: z.enum(ONBOARDING_GOALS).optional(),
  preference: z.enum(WORKFLOW_PREFERENCES).optional(),
  department: z.string().trim().max(80).optional(),
  courseName: z.string().trim().max(100).optional(),
  courseCode: z.string().trim().max(24).optional(),
  courseRoom: z.string().trim().max(40).optional(),
  course: onboardingCourseInput.optional(),
  requestedClassIds: z
    .array(z.coerce.number().int().positive())
    .max(20)
    .optional(),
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
