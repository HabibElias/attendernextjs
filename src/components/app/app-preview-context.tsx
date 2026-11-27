'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { useSearchParams } from 'next/navigation';
import type {
  AppRole,
  AttendanceChannel,
  AttendanceStatus,
  CheckInReceipt,
  ClassroomItem,
  LiveSessionState,
  RosterAttendee,
  StartSessionConfig,
  ViewState,
} from '@/lib/mock/app-data';
import {
  parseAppRole,
  readMockRole,
  subscribeMockRole,
  writeMockRole,
  type UserProfileState,
} from '@/lib/mock/role-store';
import type { PastSessionRecord } from '@/lib/mock/session-history';
import type {
  CalendarEventItem,
  ExcuseRequestItem,
  ExcuseStatus,
  StudentDirectoryItem,
} from '@/lib/mock/analytics-data';
import { INITIAL_CALENDAR_EVENTS } from '@/lib/mock/workflow-data';
import type { EnrollStudentPayload } from '@/lib/mock/directory-helpers';
import { mergeSeedSession } from '@/lib/mock/onboarding-store';
import {
  useDirectoryState,
  useHydratedWorkspace,
  useRequestsState,
  type NewRequestInput,
} from './preview-collections';
import { useSessionCollections } from './use-session-collections';

export type { NewRequestInput };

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
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [viewState, setViewState] = useState<ViewState>('success');
  const workspace = useHydratedWorkspace(role);
  const { directory, enrollStudents } = useDirectoryState(
    workspace.classes,
    workspace.setClasses,
  );
  const reqState = useRequestsState(workspace.classes);
  const sessionStore = useSessionCollections(workspace.classes);
  const session = mergeSeedSession(
    sessionStore.session,
    workspace.classes,
    workspace.seed,
  );

  return (
    <AppPreviewContext.Provider
      value={{
        role,
        profile: workspace.profile,
        updateProfile: workspace.updateProfile,
        sidebarCollapsed,
        toggleSidebar: () => setSidebarCollapsed((prev) => !prev),
        viewState,
        setViewState,
        classes: workspace.classes,
        addClass: (item: ClassroomItem) =>
          workspace.setClasses((prev) => [item, ...prev]),
        directory,
        enrollStudents,
        calendarEvents: INITIAL_CALENDAR_EVENTS,
        ...reqState,
        ...sessionStore,
        session,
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
