'use server';

import { revalidatePath } from 'next/cache';
import {
  addSingleStudentInput,
  bulkStudentsInput,
  createClassInput,
  deleteClassInput,
  reviewJoinRequestInput,
  updateClassInput,
} from '@/lib/contracts/classes';
import type {
  ClassroomItem,
  JoinRequestItem,
  StudentDirectoryItem,
} from '@/lib/types/attender';
import { actionResult } from '@/server/actions/result';
import { goRequest } from '@/server/dal/go-client';

interface EnrollmentBatchResult {
  addedCount: number;
  updatedCount: number;
  enrolledEmails?: string[];
  missingEmails?: string[];
}

function revalidateClassPaths() {
  revalidatePath('/classes');
  revalidatePath('/dashboard');
  revalidatePath('/calendar');
  revalidatePath('/sessions');
}

export async function createClassAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = createClassInput.parse(payload);
    const created = await goRequest<ClassroomItem>('/classes', {
      method: 'POST',
      body: {
        code: parsed.code ?? '',
        name: parsed.name,
        room: parsed.room ?? '',
        instructorName: parsed.instructorName ?? '',
        icon: parsed.icon,
        schedules: parsed.schedules,
        initialStudent: parsed.initialStudent,
        bulkEmails: parsed.bulkEmails,
      },
    });
    revalidateClassPaths();
    return created;
  });
}

export async function updateClassAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = updateClassInput.parse(payload);
    const updated = await goRequest<ClassroomItem>(
      `/classes/${parsed.classId}`,
      {
        method: 'PUT',
        body: {
          code: parsed.code ?? '',
          name: parsed.name,
          room: parsed.room ?? '',
          instructorName: parsed.instructorName ?? '',
          icon: parsed.icon,
          schedules: parsed.schedules,
        },
      },
    );
    revalidateClassPaths();
    revalidatePath(`/classes/${parsed.classId}`);
    return updated;
  });
}

export async function deleteClassAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = deleteClassInput.parse(payload);
    await goRequest(`/classes/${parsed.classId}`, { method: 'DELETE' });
    revalidateClassPaths();
    return { deleted: true, classId: parsed.classId };
  });
}

export async function enrollSingleStudentAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = addSingleStudentInput.parse(payload);
    const counts = await goRequest<EnrollmentBatchResult>('/classes/students', {
      method: 'POST',
      body: parsed,
    });
    const directory =
      await goRequest<StudentDirectoryItem[]>('/classes/students');
    revalidateClassPaths();
    return { ...counts, directory };
  });
}

export async function bulkEnrollStudentsAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = bulkStudentsInput.parse(payload);
    const counts = await goRequest<EnrollmentBatchResult>(
      '/classes/students/bulk',
      {
        method: 'POST',
        body: parsed,
      },
    );
    const directory =
      await goRequest<StudentDirectoryItem[]>('/classes/students');
    revalidateClassPaths();
    return { ...counts, directory };
  });
}

export async function reviewJoinRequestAction(payload: unknown) {
  return actionResult(async () => {
    const parsed = reviewJoinRequestInput.parse(payload);
    const updated = await goRequest<JoinRequestItem>(
      `/classes/join-requests/${parsed.requestId}/review`,
      {
        method: 'PATCH',
        body: { decision: parsed.decision },
      },
    );
    revalidateClassPaths();
    revalidatePath(`/classes/${updated.classId}`);
    return updated;
  });
}
