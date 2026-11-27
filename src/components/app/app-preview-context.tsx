'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';
import { useSearchParams } from 'next/navigation';
import {
  INITIAL_CLASSES,
  type AppRole,
  type AttendanceChannel,
  type AttendanceStatus,
  type CheckInReceipt,
  type ClassroomItem,
  type LiveSessionState,
  type RosterAttendee,
  type StartSessionConfig,
  type ViewState,
} from '@/lib/mock/app-data';
import {
  DEFAULT_USER_PROFILES,
  parseAppRole,
  readMockRole,
  subscribeMockRole,
  writeMockRole,
  type UserProfileState,
} from '@/lib/mock/role-store';
import type { PastSessionRecord } from '@/lib/mock/session-history';
import {
  INITIAL_DIRECTORY,
  type CalendarEventItem,
  type ExcuseCategory,
  type ExcuseRequestItem,
  type ExcuseStatus,
  type StudentDirectoryItem,
} from '@/lib/mock/analytics-data';
import {
  INITIAL_CALENDAR_EVENTS,
  INITIAL_REQUESTS,
} from '@/lib/mock/workflow-data';
import {
  applyStudentEnrollments,
  type EnrollStudentPayload,
} from '@/lib/mock/directory-helpers';
import { createRequestEntry } from './preview-state-helpers';
import { useSessionCollections } from './use-session-collections';

export interface NewRequestInput {
  classId: number;
  sessionDate: string;
  category: ExcuseCategory;
  reason: string;
}

interface PreviewContextValue {
  role: AppRole;
  profile: UserProfileState;
  updateProfile: (patch: Partial<UserProfileState>) => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  viewState: ViewState;
  setViewState: (state: ViewState) => void;
  classes: ClassroomItem[];
  addClass: (item: ClassroomItem) => void;
  session: LiveSessionState;
  pastSessions: PastSessionRecord[];
  startSession: (input: number | StartSessionConfig) => LiveSessionState;
  closeSession: () => void;
  rotateCode: () => void;
  roster: RosterAttendee[];
  updateAttendeeStatus: (id: string, status: AttendanceStatus) => void;
  updatePastAttendeeStatus: (
    sessionId: number,
    attendeeId: string,
    status: AttendanceStatus,
  ) => void;
  receipts: CheckInReceipt[];
  recordCheckIn: (
    code: string,
    channel?: AttendanceChannel,
    distanceMeters?: number,
  ) => { ok: boolean; message: string };
  directory: StudentDirectoryItem[];
  enrollStudents: (entries: EnrollStudentPayload[]) => {
    addedCount: number;
    updatedCount: number;
  };
  requests: ExcuseRequestItem[];
  reviewRequest: (id: string, status: ExcuseStatus) => void;
  submitExcuseRequest: (input: NewRequestInput) => void;
  calendarEvents: CalendarEventItem[];
}

const AppPreviewContext = createContext<PreviewContextValue | null>(null);

function useDirectoryState(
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

export function AppPreviewProvider({ children }: { children: ReactNode }) {
  const urlRole = useSearchParams().get('role');
  const parsedUrlRole = parseAppRole(urlRole);

  useEffect(() => {
    if (parsedUrlRole) writeMockRole(parsedUrlRole);
  }, [parsedUrlRole]);

  const role = useSyncExternalStore(
    subscribeMockRole,
    () => readMockRole(urlRole),
    () => parsedUrlRole ?? 'teacher',
  );
  const [profiles, setProfiles] = useState(DEFAULT_USER_PROFILES);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [viewState, setViewState] = useState<ViewState>('success');
  const [classes, setClasses] = useState(INITIAL_CLASSES);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const { directory, enrollStudents } = useDirectoryState(classes, setClasses);
  const sessionStore = useSessionCollections(classes);

  return (
    <AppPreviewContext.Provider
      value={{
        role,
        profile: profiles[role],
        updateProfile: (patch) =>
          setProfiles((prev) => ({
            ...prev,
            [role]: { ...prev[role], ...patch },
          })),
        sidebarCollapsed,
        toggleSidebar: () => setSidebarCollapsed((prev) => !prev),
        viewState,
        setViewState,
        classes,
        addClass: (item: ClassroomItem) =>
          setClasses((prev) => [item, ...prev]),
        directory,
        enrollStudents,
        calendarEvents: INITIAL_CALENDAR_EVENTS,
        requests,
        reviewRequest: (id: string, status: ExcuseStatus) =>
          setRequests((p) =>
            p.map((r) => (r.id === id ? { ...r, status } : r)),
          ),
        submitExcuseRequest: (input: NewRequestInput) => {
          const picked =
            classes.find((c) => c.id === input.classId) ?? classes[0];
          if (picked)
            setRequests((p) => [createRequestEntry(picked, input), ...p]);
        },
        ...sessionStore,
      }}
    >
      {children}
    </AppPreviewContext.Provider>
  );
}

export function useAppPreview() {
  const ctx = useContext(AppPreviewContext);
  if (!ctx) throw new Error('useAppPreview must be inside AppPreviewProvider');
  return ctx;
}
