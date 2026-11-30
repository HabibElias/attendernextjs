import { z } from 'zod';
import type { CreateClassInputPayload } from '@/components/app/use-class-mutations';
import { schedulePayload } from '@/lib/contracts/classes';
import { parseBulkEmailTokens } from '@/lib/mock/directory-helpers';
import type { ClassroomItem } from '@/lib/types/attender';
import type { CourseStudentMode } from './course-optional-students';
import type { ScheduleDraft } from './schedule-row-fields';

export interface CourseFormDraft {
  code: string;
  name: string;
  instructorName: string;
  room: string;
  schedules: ScheduleDraft[];
  studentMode: CourseStudentMode;
  studentEmail: string;
  bulkEmailsText: string;
}

const emailCheck = z.string().email();

export const courseFormDraftSchema = z
  .object({
    code: z.string().trim().max(24, 'Max 24 characters.'),
    name: z.string().trim().min(2, 'Enter the course title.').max(100),
    instructorName: z.string().trim().max(80, 'Max 80 characters.'),
    room: z.string().trim().max(40, 'Max 40 characters.'),
    schedules: z.array(schedulePayload).min(1, 'Add at least one schedule.'),
    studentMode: z.enum(['none', 'single', 'bulk']),
    studentEmail: z.string(),
    bulkEmailsText: z.string(),
  })
  .superRefine((val, ctx) => {
    if (val.studentMode === 'single') {
      if (!emailCheck.safeParse(val.studentEmail.trim()).success) {
        ctx.addIssue({
          code: 'custom',
          message: 'Enter a valid academic email address.',
          path: ['studentEmail'],
        });
      }
    }
    if (val.studentMode === 'bulk') {
      const tokens = parseBulkEmailTokens(val.bulkEmailsText);
      if (tokens.length === 0) {
        ctx.addIssue({
          code: 'custom',
          message: 'Enter at least one student email.',
          path: ['bulkEmailsText'],
        });
      } else if (tokens.some((e) => !emailCheck.safeParse(e).success)) {
        ctx.addIssue({
          code: 'custom',
          message: 'One or more email addresses are invalid.',
          path: ['bulkEmailsText'],
        });
      }
    }
  });

function pickDefaultSchedules(course?: ClassroomItem): ScheduleDraft[] {
  if (!course || course.schedules.length === 0) {
    return [{ day: 'Monday', start: '09:00', end: '10:30' }];
  }
  return course.schedules.map((s) => ({
    day: s.day,
    start: s.start,
    end: s.end,
  }));
}

function pickInstructor(course?: ClassroomItem, fallback?: string): string {
  if (course?.instructor) return course.instructor;
  return fallback ?? '';
}

export function buildCourseDefaultDraft(params: {
  course?: ClassroomItem;
  defaultInstructorName?: string;
}): CourseFormDraft {
  const { course, defaultInstructorName } = params;
  return {
    code: course?.code ?? '',
    name: course?.name ?? '',
    instructorName: pickInstructor(course, defaultInstructorName),
    room: course?.room ?? '',
    schedules: pickDefaultSchedules(course),
    studentMode: 'none',
    studentEmail: '',
    bulkEmailsText: '',
  };
}

export function toCoursePayload(
  draft: CourseFormDraft,
  allowStudents: boolean,
): CreateClassInputPayload {
  const payload: CreateClassInputPayload = {
    code: draft.code.trim() ? draft.code.trim().toUpperCase() : undefined,
    name: draft.name.trim(),
    room: draft.room.trim() || undefined,
    instructorName: draft.instructorName.trim() || undefined,
    icon: '0xe001',
    schedules: draft.schedules,
  };
  if (allowStudents && draft.studentMode === 'single') {
    payload.initialStudent = { email: draft.studentEmail.trim() };
  }
  if (allowStudents && draft.studentMode === 'bulk') {
    payload.bulkEmails = parseBulkEmailTokens(draft.bulkEmailsText);
  }
  return payload;
}
