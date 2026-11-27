'use client';

import {
  useState,
  useSyncExternalStore,
  type Dispatch,
  type SetStateAction,
} from 'react';
import {
  INITIAL_CLASSES,
  type AppRole,
  type ClassroomItem,
} from '@/lib/mock/app-data';
import {
  DEFAULT_USER_PROFILES,
  type UserProfileState,
} from '@/lib/mock/role-store';
import {
  INITIAL_DIRECTORY,
  type ExcuseCategory,
  type ExcuseStatus,
} from '@/lib/mock/analytics-data';
import { INITIAL_REQUESTS } from '@/lib/mock/workflow-data';
import {
  applyStudentEnrollments,
  type EnrollStudentPayload,
} from '@/lib/mock/directory-helpers';
import {
  mergeSeedClasses,
  mergeSeedProfile,
  readOnboardingSeed,
  subscribeOnboardingSeed,
} from '@/lib/mock/onboarding-store';
import { createRequestEntry } from './preview-state-helpers';

export interface NewRequestInput {
  classId: number;
  sessionDate: string;
  category: ExcuseCategory;
  reason: string;
}

export function useDirectoryState(
  classes: ClassroomItem[],
  setClasses: Dispatch<SetStateAction<ClassroomItem[]>>,
) {
  const [directory, setDirectory] = useState(INITIAL_DIRECTORY);

  function enrollStudents(entries: EnrollStudentPayload[]) {
    const res = applyStudentEnrollments(directory, classes, entries);
    setDirectory(res.nextDirectory);
    setClasses(res.nextClasses);
    return { addedCount: res.addedCount, updatedCount: res.updatedCount };
  }

  return { directory, enrollStudents };
}

export function useRequestsState(classes: ClassroomItem[]) {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);

  function reviewRequest(id: string, status: ExcuseStatus) {
    setRequests((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status } : row)),
    );
  }

  function submitExcuseRequest(input: NewRequestInput) {
    const picked = classes.find((c) => c.id === input.classId) ?? classes[0];
    if (picked) {
      setRequests((prev) => [createRequestEntry(picked, input), ...prev]);
    }
  }

  return { requests, reviewRequest, submitExcuseRequest };
}

export function useHydratedWorkspace(role: AppRole) {
  const seed = useSyncExternalStore(
    subscribeOnboardingSeed,
    readOnboardingSeed,
    () => null,
  );
  const [profileOverrides, setProfileOverrides] = useState<
    Partial<Record<AppRole, Partial<UserProfileState>>>
  >({});
  const [classes, setClasses] = useState(INITIAL_CLASSES);
  const profile = mergeSeedProfile(
    DEFAULT_USER_PROFILES[role],
    profileOverrides[role],
    role,
    seed,
  );
  const mergedClasses = mergeSeedClasses(classes, profile.name, seed);

  return {
    seed,
    profile,
    classes: mergedClasses,
    setClasses,
    updateProfile: (patch: Partial<UserProfileState>) =>
      setProfileOverrides((prev) => ({
        ...prev,
        [role]: { ...(prev[role] ?? {}), ...patch },
      })),
  };
}
