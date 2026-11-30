import { z } from 'zod';

export const classSession = z.object({
  id: z.number().int(),
  classId: z.number().int(),
  scheduleId: z.number().int().nullable(),
  sessionDate: z.string().nullable(),
  startTime: z.string().nullable(),
  endTime: z.string().nullable(),
  attendanceCode: z.string().nullable(),
  isActive: z.boolean(),
  createdAt: z.string().nullable(),
});

export const createSessionInput = z.strictObject({
  classId: z.coerce.number().int().positive(),
  scheduleId: z.coerce.number().int().positive().optional(),
  rotationSeconds: z.coerce.number().int().min(15).max(300).optional(),
  lateAfterMinutes: z.coerce.number().int().min(1).max(60).optional(),
  enforceGeofence: z.boolean().optional(),
  geofenceRadiusMeters: z.coerce.number().int().min(10).max(500).optional(),
});

export const closeSessionInput = z.strictObject({
  classId: z.coerce.number().int().positive(),
});

export const overrideRosterStatusInput = z.strictObject({
  sessionId: z.coerce.number().int().positive(),
  studentId: z.string().trim().min(1).max(64),
  status: z.enum(['present', 'late', 'absent', 'excused']),
});
