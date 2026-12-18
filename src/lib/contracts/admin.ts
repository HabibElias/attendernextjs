import { z } from 'zod';

export const assignableRole = z.enum(['student', 'teacher', 'admin']);

export const roleChangeInput = z.strictObject({
  targetUserId: z.uuid().optional(),
  toRole: assignableRole,
  reason: z
    .string()
    .trim()
    .min(10, 'Explain the business need (10+ characters).')
    .max(500),
});

export const roleReviewInput = z.strictObject({
  requestId: z.uuid(),
  decision: z.enum(['approve', 'reject']),
  note: z.string().trim().max(500).optional(),
});

export const userStatusInput = z.strictObject({
  userId: z.uuid(),
  disabled: z.boolean(),
  reason: z.string().trim().min(5, 'Give a reason (5+ characters).').max(300),
});

export const accessReviewInput = z.strictObject({
  notes: z.string().trim().min(5, 'Summarize the review.').max(2000),
  revokeUserIds: z.array(z.uuid()).max(200),
});

export const auditFilterInput = z.object({
  category: z
    .enum(['auth', 'authz', 'data', 'admin', 'system'])
    .optional()
    .catch(undefined),
  outcome: z.enum(['success', 'failure', 'denied']).optional().catch(undefined),
  actor: z.string().trim().max(160).optional().catch(undefined),
  before: z.coerce.number().int().positive().optional().catch(undefined),
});

export const backupNameInput = z.strictObject({
  name: z.string().regex(/^attender-\d{8}-\d{6}\.db\.enc$/),
});
