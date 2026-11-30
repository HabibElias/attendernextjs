export type AppRole = 'teacher' | 'student';
export type ViewState =
  'success' | 'loading' | 'empty' | 'error' | 'permission-denied';

export type AttendanceStatus = 'present' | 'late' | 'absent' | 'excused';
export type AttendanceChannel = 'qr' | 'code' | 'override';
export type ExcuseCategory = 'medical' | 'academic' | 'personal' | 'other';
export type ExcuseStatus = 'pending' | 'approved' | 'rejected';
export type CalendarEventKind =
  'scheduled' | 'present' | 'late' | 'excused' | 'holiday';

export interface UserProfileState {
  id: string;
  email: string;
  fullName: string;
  role: AppRole | null;
  department: string;
  code: string;
  photoUrl: string | null;
  profileComplete: boolean;
  onboardingGoal?: string;
  workflowPreference?: string;
}

export interface ClassScheduleItem {
  id: number;
  day:
    | 'Monday'
    | 'Tuesday'
    | 'Wednesday'
    | 'Thursday'
    | 'Friday'
    | 'Saturday'
    | 'Sunday';
  start: string;
  end: string;
}

export interface ClassroomItem {
  id: number;
  code: string;
  name: string;
  room: string;
  instructor: string;
  enrolledCount: number;
  schedules: ClassScheduleItem[];
  attendanceRate: number;
  attendedCount: number;
  totalSessions: number;
  lastCheckIn: string;
  missingEmails?: string[];
  enrollmentNotice?: string;
}

export interface StudentDirectoryItem {
  id: string;
  studentCode: string;
  name: string;
  email: string;
  courseCodes: string[];
  attendanceRate: number;
  missedStreak: number;
  lastSeen: string;
}

export interface RosterAttendee {
  id: string;
  studentCode?: string;
  name: string;
  email: string;
  status: AttendanceStatus;
  channel?: AttendanceChannel;
  checkedInAt: string | null;
}

export interface StartSessionConfig {
  classId: number;
  rotationSeconds?: number;
  lateAfterMinutes?: number;
  enforceGeofence?: boolean;
  geofenceRadiusMeters?: number;
}

export interface LiveSessionState {
  id: number;
  classId: number;
  className: string;
  room: string;
  code: string;
  isActive: boolean;
  startedAt: string;
  secondsRemaining: number;
  rotationSeconds: number;
  lateAfterMinutes: number;
  enforceGeofence: boolean;
  geofenceRadiusMeters: number;
  codeExpiresAt?: string;
}

export interface PastSessionRecord {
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
  roster: RosterAttendee[];
}

export interface CheckInReceipt {
  id: string;
  sessionId?: number;
  className: string;
  room: string;
  timestamp: string;
  status: AttendanceStatus;
  channel?: AttendanceChannel;
  codeUsed: string;
}

export interface ExcuseRequestItem {
  id: string;
  studentCode: string;
  studentName: string;
  courseCode: string;
  courseName: string;
  sessionDate: string;
  submittedAt: string;
  category: ExcuseCategory;
  reason: string;
  status: ExcuseStatus;
}

export interface CalendarEventItem {
  id: string;
  date: string;
  courseCode: string;
  courseName: string;
  room: string;
  timeRange: string;
  kind: CalendarEventKind;
}

export interface AttendanceTrendPoint {
  label: string;
  present: number;
  late: number;
  excused: number;
  absent: number;
}

export interface EnrollStudentPayload {
  email: string;
  courseCodes: string[];
  classIds?: number[];
}

export interface StudentLookupItem {
  email: string;
  found: boolean;
  id?: string;
  name?: string;
  studentCode?: string;
}

export interface EnrollmentBatchResult {
  addedCount: number;
  updatedCount: number;
  enrolledEmails?: string[];
  missingEmails?: string[];
}

export type JoinRequestStatus = 'pending' | 'approved' | 'rejected';

export interface DiscoverClassItem {
  id: number;
  code: string;
  name: string;
  room: string;
  instructor: string;
  enrolledCount: number;
  schedules: ClassScheduleItem[];
  joinStatus: 'none' | 'pending' | 'enrolled' | 'rejected';
}

export interface JoinRequestItem {
  id: string;
  classId: number;
  courseCode: string;
  courseName: string;
  instructor: string;
  room: string;
  studentId: string;
  studentName: string;
  studentCode: string;
  studentEmail: string;
  note?: string;
  status: JoinRequestStatus;
  createdAt: string;
}

export interface WorkspaceBootstrap {
  profile: UserProfileState;
  role: AppRole;
  classes: ClassroomItem[];
  directory: StudentDirectoryItem[];
  activeSession: LiveSessionState | null;
  activeRoster: RosterAttendee[];
  pastSessions: PastSessionRecord[];
  receipts: CheckInReceipt[];
  requests: ExcuseRequestItem[];
  joinRequests: JoinRequestItem[];
  calendarEvents: CalendarEventItem[];
  weeklyTrend: AttendanceTrendPoint[];
}
