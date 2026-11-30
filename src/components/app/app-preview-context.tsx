'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import type {
  AppRole,
  AttendanceChannel,
  AttendanceStatus,
  AttendanceTrendPoint,
  CalendarEventItem,
  CheckInReceipt,
  ClassroomItem,
  EnrollStudentPayload,
  ExcuseRequestItem,
  JoinRequestItem,
  LiveSessionState,
  PastSessionRecord,
  RosterAttendee,
  StartSessionConfig,
  StudentDirectoryItem,
  ViewState,
  WorkspaceBootstrap,
} from '@/lib/types/attender';
import {
  usePreviewCollections,
  type CreateClassInputPayload,
  type NewRequestInput,
  type UpdateClassInputPayload,
  type WorkspaceMutationOutcome,
} from './preview-collections';
import { useSessionCollections } from './use-session-collections';
import type { WorkspaceProfileView } from './workspace-mappers';

export type {
  NewRequestInput,
  CreateClassInputPayload,
  UpdateClassInputPayload,
};

interface AppPreviewContextValue {
  role: AppRole;
  profile: WorkspaceProfileView;
  updateProfile: (
    patch: Partial<WorkspaceProfileView>,
  ) => Promise<WorkspaceMutationOutcome>;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  viewState: ViewState;
  setViewState: (state: ViewState) => void;
  actionError: string | null;
  clearActionError: () => void;
  classes: ClassroomItem[];
  addClass: (
    item: CreateClassInputPayload,
  ) => Promise<WorkspaceMutationOutcome<ClassroomItem>>;
  updateClass: (
    item: UpdateClassInputPayload,
  ) => Promise<WorkspaceMutationOutcome<ClassroomItem>>;
  joinClass: (
    courseCode: string,
  ) => Promise<WorkspaceMutationOutcome<ClassroomItem>>;
  requestJoinClass: (
    classId: number,
    note?: string,
  ) => Promise<WorkspaceMutationOutcome<JoinRequestItem>>;
  reviewJoinRequest: (
    requestId: string,
    decision: 'approved' | 'rejected',
  ) => Promise<WorkspaceMutationOutcome<JoinRequestItem>>;
  joinRequests: JoinRequestItem[];
  session: LiveSessionState;
  pastSessions: PastSessionRecord[];
  startSession: (
    input: number | StartSessionConfig,
  ) => Promise<LiveSessionState | null>;
  closeSession: () => Promise<void>;
  rotateCode: () => Promise<void>;
  roster: RosterAttendee[];
  overrideStatus: (
    id: string,
    status: AttendanceStatus,
    sessionId?: number,
  ) => Promise<void>;
  updateAttendeeStatus: (id: string, status: AttendanceStatus) => Promise<void>;
  updatePastAttendeeStatus: (
    sessionId: number,
    id: string,
    status: AttendanceStatus,
  ) => Promise<void>;
  receipts: CheckInReceipt[];
  recordCheckIn: (
    code: string,
    channel?: AttendanceChannel,
    distanceMeters?: number,
  ) => Promise<{ ok: boolean; message: string; receipt?: CheckInReceipt }>;
  directory: StudentDirectoryItem[];
  enrollStudents: (entries: EnrollStudentPayload[]) => Promise<{
    addedCount: number;
    updatedCount: number;
    missingEmails?: string[];
    error?: string;
  }>;
  requests: ExcuseRequestItem[];
  reviewRequest: (id: string, status: 'approved' | 'rejected') => Promise<void>;
  submitExcuseRequest: (
    input: NewRequestInput,
  ) => Promise<WorkspaceMutationOutcome<ExcuseRequestItem>>;
  calendarEvents: CalendarEventItem[];
  weeklyTrend: AttendanceTrendPoint[];
}

const AppPreviewContext = createContext<AppPreviewContextValue | null>(null);

export function AppPreviewProvider({
  initialData,
  children,
}: {
  initialData: WorkspaceBootstrap;
  children: ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [viewState, setViewState] = useState<ViewState>('success');
  const [actionError, setActionError] = useState<string | null>(null);

  const collections = usePreviewCollections(initialData, setActionError);
  const sessions = useSessionCollections(initialData, setActionError);

  return (
    <AppPreviewContext.Provider
      value={{
        role: initialData.role,
        profile: collections.profile,
        updateProfile: collections.updateProfile,
        sidebarCollapsed,
        toggleSidebar: () => setSidebarCollapsed((c) => !c),
        viewState,
        setViewState,
        actionError,
        clearActionError: () => setActionError(null),
        classes: collections.classes,
        addClass: collections.addClass,
        updateClass: collections.updateClass,
        joinClass: collections.joinClass,
        requestJoinClass: collections.requestJoinClass,
        reviewJoinRequest: collections.reviewJoinRequest,
        joinRequests: collections.joinRequests,
        session: sessions.session,
        pastSessions: sessions.pastSessions,
        startSession: sessions.startSession,
        closeSession: sessions.closeSession,
        rotateCode: sessions.rotateCode,
        roster: sessions.roster,
        overrideStatus: sessions.overrideStatus,
        updateAttendeeStatus: sessions.updateAttendeeStatus,
        updatePastAttendeeStatus: sessions.updatePastAttendeeStatus,
        receipts: sessions.receipts,
        recordCheckIn: sessions.recordCheckIn,
        directory: collections.directory,
        enrollStudents: collections.enrollStudents,
        requests: collections.requests,
        reviewRequest: collections.reviewRequest,
        submitExcuseRequest: collections.submitExcuseRequest,
        calendarEvents: collections.calendarEvents,
        weeklyTrend: collections.weeklyTrend,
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
