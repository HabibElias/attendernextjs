import 'server-only';
import type {
  AttendanceTrendPoint,
  CalendarEventItem,
  ClassroomItem,
  DiscoverClassItem,
  StudentDirectoryItem,
  UserProfileState,
  WorkspaceBootstrap,
} from '@/lib/types/attender';
import { getAccessToken, getRefreshToken } from './cookies';
import { BackendActionError } from './errors';
import { mapGoJoinRequest, type RawGoJoinRequest } from './go-class-mappers';
import { goRequest } from './go-client';
import {
  mapGoList,
  mapGoPastSession,
  mapGoReceipt,
  mapGoRequest,
  mapGoRosterItem,
  mapGoSession,
  safeArray,
  type RawGoPastSession,
  type RawGoReceipt,
  type RawGoRequest,
  type RawGoRosterItem,
  type RawGoSession,
} from './go-mappers';

interface GoDashboardPayload {
  role: 'teacher' | 'student';
  weeklyTrend: AttendanceTrendPoint[];
  classes: ClassroomItem[];
  activeSession: RawGoSession | null;
  activeRoster: RawGoRosterItem[];
  directory: StudentDirectoryItem[];
  receipts: RawGoReceipt[];
  requests: RawGoRequest[];
  joinRequests?: RawGoJoinRequest[];
  calendarEvents: CalendarEventItem[];
}

export interface GoSessionsOverview {
  activeSession: RawGoSession | null;
  activeRoster: RawGoRosterItem[];
  pastSessions: RawGoPastSession[];
}

export interface GoSessionDetail {
  session: RawGoSession;
  roster: RawGoRosterItem[];
  past: RawGoPastSession | null;
}

export type WorkspaceLoadResult =
  | { status: 'unauthenticated' }
  | { status: 'onboarding'; profile: UserProfileState }
  | { status: 'admin' }
  | { status: 'ready'; data: WorkspaceBootstrap }
  | { status: 'unavailable' };

export async function hasSessionCookies(): Promise<boolean> {
  const [access, refresh] = await Promise.all([
    getAccessToken(),
    getRefreshToken(),
  ]);
  return Boolean(access || refresh);
}

export async function getServerProfile(): Promise<UserProfileState | null> {
  if (!(await hasSessionCookies())) return null;
  try {
    return await goRequest<UserProfileState>('/profile');
  } catch (error) {
    if (
      error instanceof BackendActionError &&
      error.code === 'UNAUTHENTICATED'
    ) {
      return null;
    }
    throw error;
  }
}

function buildBootstrapData(
  profile: UserProfileState,
  dashboard: GoDashboardPayload,
  sessionsOverview: GoSessionsOverview,
): WorkspaceBootstrap {
  const rawSession = sessionsOverview.activeSession ?? dashboard.activeSession;
  const rawRoster = sessionsOverview.activeSession
    ? sessionsOverview.activeRoster
    : dashboard.activeRoster;

  return {
    profile,
    role: profile.role === 'teacher' ? 'teacher' : 'student',
    classes: safeArray(dashboard.classes),
    directory: safeArray(dashboard.directory),
    activeSession: rawSession ? mapGoSession(rawSession) : null,
    activeRoster: mapGoList(rawRoster, mapGoRosterItem),
    pastSessions: mapGoList(sessionsOverview.pastSessions, mapGoPastSession),
    receipts: mapGoList(dashboard.receipts, mapGoReceipt),
    requests: mapGoList(dashboard.requests, mapGoRequest),
    joinRequests: mapGoList(dashboard.joinRequests, mapGoJoinRequest),
    calendarEvents: safeArray(dashboard.calendarEvents),
    weeklyTrend: safeArray(dashboard.weeklyTrend),
  };
}

function mapWorkspaceFailure(error: unknown): WorkspaceLoadResult {
  if (error instanceof BackendActionError) {
    if (error.code === 'UNAUTHENTICATED') return { status: 'unauthenticated' };
    if (error.code === 'SERVICE_UNAVAILABLE') return { status: 'unavailable' };
  }
  throw error;
}

export async function loadWorkspaceState(): Promise<WorkspaceLoadResult> {
  if (!(await hasSessionCookies())) return { status: 'unauthenticated' };
  try {
    const profile = await goRequest<UserProfileState>('/profile');
    if (!profile.profileComplete || !profile.role) {
      return { status: 'onboarding', profile };
    }
    const [dashboard, sessionsOverview] = await Promise.all([
      goRequest<GoDashboardPayload>('/dashboard'),
      goRequest<GoSessionsOverview>('/sessions'),
    ]);
    return {
      status: 'ready',
      data: buildBootstrapData(profile, dashboard, sessionsOverview),
    };
  } catch (error) {
    return mapWorkspaceFailure(error);
  }
}

export async function loadSessionLiveDetail(sessionId: number) {
  const raw = await goRequest<GoSessionDetail>(`/sessions/${sessionId}`);
  return {
    session: mapGoSession(raw.session),
    roster: mapGoList(raw.roster, mapGoRosterItem),
    past: raw.past ? mapGoPastSession(raw.past) : null,
  };
}

export async function discoverClasses(
  query = '',
): Promise<DiscoverClassItem[]> {
  const trimmed = query.trim();
  const suffix = trimmed ? `?q=${encodeURIComponent(trimmed)}` : '';
  return safeArray(
    await goRequest<DiscoverClassItem[]>(`/classes/discover${suffix}`),
  );
}
