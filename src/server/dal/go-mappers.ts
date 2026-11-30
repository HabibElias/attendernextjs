import 'server-only';
import type {
  AttendanceChannel,
  AttendanceStatus,
  CheckInReceipt,
  ExcuseCategory,
  ExcuseRequestItem,
  ExcuseStatus,
  LiveSessionState,
  PastSessionRecord,
  RosterAttendee,
} from '@/lib/types/attender';

export interface RawGoSession {
  id: number;
  classId: number;
  className: string;
  room: string;
  attendanceCode?: string;
  code?: string;
  isActive: boolean;
  startedAt: string;
  secondsRemaining: number;
  rotationSeconds: number;
  lateAfterMinutes: number;
  enforceGeofence: boolean;
  geofenceRadiusMeters: number;
  codeExpiresAt?: string;
}

export interface RawGoRosterItem {
  id?: string;
  studentId?: string;
  studentCode?: string;
  name: string;
  email: string;
  status: AttendanceStatus;
  channel?: AttendanceChannel;
  checkedInAt?: string | null;
}

export interface RawGoPastSession {
  id: number;
  classId: number;
  courseCode: string;
  className: string;
  room: string;
  dateLabel: string;
  timeRange: string;
  rotationSeconds: number;
  lateAfterMinutes: number;
  enforceGeofence: boolean;
  geofenceRadiusMeters: number;
  roster?: RawGoRosterItem[];
}

export interface RawGoReceipt {
  id: string;
  sessionId?: number;
  className: string;
  room: string;
  status: AttendanceStatus;
  channel?: AttendanceChannel;
  codeUsed: string;
  timestamp?: string;
  checkedInAt?: string;
}

export interface RawGoRequest {
  id: string;
  studentCode: string;
  studentName: string;
  courseCode: string;
  courseName: string;
  sessionDate: string;
  submittedAt?: string;
  createdAt?: string;
  category: ExcuseCategory;
  reason: string;
  status: ExcuseStatus;
}

export function formatClockLabel(raw?: string | null): string | null {
  if (!raw) return null;
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatStampLabel(raw?: string | null): string {
  if (!raw) return 'Just now';
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;
  const day = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
  const time = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${day} · ${time}`;
}

export function mapGoSession(raw: RawGoSession): LiveSessionState {
  return {
    id: raw.id,
    classId: raw.classId,
    className: raw.className,
    room: raw.room,
    code: raw.attendanceCode ?? raw.code ?? '------',
    isActive: raw.isActive,
    startedAt: formatClockLabel(raw.startedAt) ?? 'Not started',
    secondsRemaining: raw.secondsRemaining,
    rotationSeconds: raw.rotationSeconds,
    lateAfterMinutes: raw.lateAfterMinutes,
    enforceGeofence: raw.enforceGeofence,
    geofenceRadiusMeters: raw.geofenceRadiusMeters,
    codeExpiresAt: raw.codeExpiresAt,
  };
}

export function mapGoRosterItem(raw: RawGoRosterItem): RosterAttendee {
  return {
    id: raw.studentId ?? raw.id ?? '',
    studentCode: raw.studentCode,
    name: raw.name,
    email: raw.email,
    status: raw.status,
    channel: raw.channel,
    checkedInAt: formatClockLabel(raw.checkedInAt),
  };
}

export function mapGoPastSession(raw: RawGoPastSession): PastSessionRecord {
  return {
    id: raw.id,
    classId: raw.classId,
    courseCode: raw.courseCode,
    className: raw.className,
    room: raw.room,
    dateLabel: raw.dateLabel,
    timeRange: raw.timeRange,
    rotationSeconds: raw.rotationSeconds,
    lateAfterMinutes: raw.lateAfterMinutes,
    enforceGeofence: raw.enforceGeofence,
    geofenceRadiusMeters: raw.geofenceRadiusMeters,
    roster: (raw.roster ?? []).map(mapGoRosterItem),
  };
}

export function mapGoReceipt(raw: RawGoReceipt): CheckInReceipt {
  return {
    id: raw.id,
    sessionId: raw.sessionId,
    className: raw.className,
    room: raw.room,
    timestamp: raw.timestamp ?? formatStampLabel(raw.checkedInAt),
    status: raw.status,
    channel: raw.channel,
    codeUsed: raw.codeUsed,
  };
}

export function safeArray<T>(items: T[] | null | undefined): T[] {
  return items ?? [];
}

export function mapGoList<T, R>(
  items: T[] | null | undefined,
  mapper: (item: T) => R,
): R[] {
  return items ? items.map(mapper) : [];
}

export function mapGoRequest(raw: RawGoRequest): ExcuseRequestItem {
  return {
    id: raw.id,
    studentCode: raw.studentCode,
    studentName: raw.studentName,
    courseCode: raw.courseCode,
    courseName: raw.courseName,
    sessionDate: raw.sessionDate,
    submittedAt: raw.submittedAt ?? formatStampLabel(raw.createdAt),
    category: raw.category,
    reason: raw.reason,
    status: raw.status,
  };
}
