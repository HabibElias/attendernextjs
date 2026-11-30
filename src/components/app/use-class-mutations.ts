'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { joinClassAction } from '@/features/student-classes/actions/student-class-actions';
import {
  bulkEnrollStudentsAction,
  createClassAction,
  enrollSingleStudentAction,
  updateClassAction,
} from '@/features/teacher-classes/actions/class-actions';
import type {
  ClassroomItem,
  ClassScheduleItem,
  EnrollStudentPayload,
  JoinRequestItem,
  StudentDirectoryItem,
  WorkspaceBootstrap,
} from '@/lib/types/attender';
import { useJoinRequestMutations } from './use-join-request-mutations';

export interface CreateClassInputPayload {
  code?: string;
  name: string;
  room?: string;
  instructorName?: string;
  icon?: string;
  schedules: Array<Omit<ClassScheduleItem, 'id'>>;
  initialStudent?: { email: string };
  bulkEmails?: string[];
}

export interface UpdateClassInputPayload {
  classId: number;
  code?: string;
  name: string;
  room?: string;
  instructorName?: string;
  icon?: string;
  schedules: Array<Omit<ClassScheduleItem, 'id'>>;
}

interface ClassOverlay {
  ref: WorkspaceBootstrap;
  classes?: ClassroomItem[];
  directory?: StudentDirectoryItem[];
  joinRequests?: JoinRequestItem[];
}

function notifyEnrollmentOutcome(data: {
  addedCount: number;
  updatedCount: number;
  missingEmails?: string[];
}) {
  if (data.addedCount > 0 || data.updatedCount > 0) {
    toast.success(
      `Enrolled ${data.addedCount} new, updated ${data.updatedCount}.`,
    );
  }
  const missing = data.missingEmails ?? [];
  if (missing.length > 0) {
    toast.warning(
      `No student account found for: ${missing.join(', ')} (skipped).`,
    );
  }
}

function useEnrollmentMutation(params: {
  patch: (updater: (b: ClassOverlay) => Partial<ClassOverlay>) => void;
  onActionError: (msg: string | null) => void;
}) {
  const router = useRouter();
  const { patch, onActionError } = params;

  return async function enrollStudents(entries: EnrollStudentPayload[]) {
    onActionError(null);
    const first = entries[0];
    if (!first) {
      return { addedCount: 0, updatedCount: 0, error: 'No students provided.' };
    }
    const res =
      entries.length === 1
        ? await enrollSingleStudentAction(first)
        : await bulkEnrollStudentsAction({
            emails: entries.map((e) => e.email),
            courseCodes: first.courseCodes.length
              ? first.courseCodes
              : undefined,
            classIds: first.classIds,
          });
    if (res.error || !res.data) {
      const msg = res.error?.message ?? 'Could not enroll students.';
      toast.error(msg);
      return { addedCount: 0, updatedCount: 0, error: msg };
    }
    patch(() => ({ directory: res.data.directory }));
    notifyEnrollmentOutcome(res.data);
    router.refresh();
    return {
      addedCount: res.data.addedCount,
      updatedCount: res.data.updatedCount,
      missingEmails: res.data.missingEmails ?? [],
    };
  };
}

function notifyClassCreated(created: ClassroomItem) {
  toast.success(`Created ${created.code} — ${created.name}.`);
  if (created.enrollmentNotice) toast.warning(created.enrollmentNotice);
}

function useCourseActions(params: {
  initialData: WorkspaceBootstrap;
  patch: (updater: (b: ClassOverlay) => Partial<ClassOverlay>) => void;
  onActionError: (msg: string | null) => void;
}) {
  const router = useRouter();
  const { initialData, patch, onActionError } = params;

  async function addClass(payload: CreateClassInputPayload) {
    onActionError(null);
    const res = await createClassAction(payload);
    if (res.error || !res.data) {
      const msg = res.error?.message ?? 'Could not create course.';
      toast.error(msg);
      return { ok: false, error: msg };
    }
    patch((b) => ({
      classes: [res.data, ...(b.classes ?? initialData.classes)],
    }));
    notifyClassCreated(res.data);
    router.refresh();
    return { ok: true, data: res.data };
  }

  async function updateClass(payload: UpdateClassInputPayload) {
    onActionError(null);
    const res = await updateClassAction(payload);
    if (res.error || !res.data) {
      const msg = res.error?.message ?? 'Could not update course.';
      toast.error(msg);
      return { ok: false, error: msg };
    }
    const updated = res.data;
    patch((b) => ({
      classes: (b.classes ?? initialData.classes).map((c) =>
        c.id === updated.id ? updated : c,
      ),
    }));
    toast.success(`Updated ${updated.code} — ${updated.name}.`);
    router.refresh();
    return { ok: true, data: updated };
  }

  async function joinClass(courseCode: string) {
    onActionError(null);
    const res = await joinClassAction({ courseCode });
    if (res.error || !res.data) {
      const msg = res.error?.message ?? 'Could not join course.';
      toast.error(msg);
      return { ok: false, error: msg };
    }
    patch((b) => {
      const list = b.classes ?? initialData.classes;
      const has = list.some((c) => c.id === res.data.id);
      return { classes: has ? list : [res.data, ...list] };
    });
    toast.success(`Joined ${res.data.code} — ${res.data.name}.`);
    router.refresh();
    return { ok: true, data: res.data };
  }

  return { addClass, updateClass, joinClass };
}

export function useClassMutations(
  initialData: WorkspaceBootstrap,
  onActionError: (msg: string | null) => void,
) {
  const [overlay, setOverlay] = useState<ClassOverlay | null>(null);
  const current = overlay?.ref === initialData ? overlay : null;
  const classes = current?.classes ?? initialData.classes;
  const directory = current?.directory ?? initialData.directory;
  const joinRequests = current?.joinRequests ?? initialData.joinRequests;

  function patch(updater: (base: ClassOverlay) => Partial<ClassOverlay>) {
    setOverlay((prev) => {
      const base: ClassOverlay =
        prev?.ref === initialData ? prev : { ref: initialData };
      return { ...base, ...updater(base) };
    });
  }

  const courseActions = useCourseActions({ initialData, patch, onActionError });
  const enrollStudents = useEnrollmentMutation({ patch, onActionError });
  const joinRequestActions = useJoinRequestMutations({
    initialData,
    patch,
    onActionError,
  });

  return {
    classes,
    directory,
    joinRequests,
    ...courseActions,
    ...joinRequestActions,
    enrollStudents,
  };
}
