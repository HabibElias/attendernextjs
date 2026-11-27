export type AppRole = 'teacher' | 'student';
export type ViewState =
  'success' | 'loading' | 'empty' | 'error' | 'permission-denied';

export type AttendanceStatus = 'present' | 'late' | 'absent' | 'excused';
export type AttendanceChannel = 'qr' | 'code' | 'override';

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

export const INITIAL_CLASSES: ClassroomItem[] = [
  {
    id: 1,
    code: 'CS 301',
    name: 'Software Engineering',
    room: 'Room 204',
    instructor: 'Prof. Eleanor Vance',
    enrolledCount: 32,
    schedules: [
      { id: 101, day: 'Monday', start: '09:00', end: '10:30' },
      { id: 102, day: 'Wednesday', start: '09:00', end: '10:30' },
    ],
    attendanceRate: 94.7,
    attendedCount: 18,
    totalSessions: 19,
    lastCheckIn: 'Today · 09:02 AM',
  },
  {
    id: 2,
    code: 'CS 310',
    name: 'Database Systems',
    room: 'Lab 112',
    instructor: 'Prof. Eleanor Vance',
    enrolledCount: 28,
    schedules: [{ id: 103, day: 'Tuesday', start: '11:00', end: '12:30' }],
    attendanceRate: 88.9,
    attendedCount: 16,
    totalSessions: 18,
    lastCheckIn: 'Tue · 11:04 AM',
  },
  {
    id: 3,
    code: 'CS 204',
    name: 'Data Structures & Algorithms',
    room: 'Hall B3',
    instructor: 'Dr. Samuel Kebede',
    enrolledCount: 45,
    schedules: [{ id: 104, day: 'Thursday', start: '14:00', end: '15:30' }],
    attendanceRate: 76.5,
    attendedCount: 13,
    totalSessions: 17,
    lastCheckIn: 'Thu · 02:11 PM',
  },
];

export const INITIAL_SESSION: LiveSessionState = {
  id: 801,
  classId: 1,
  className: 'Software Engineering',
  room: 'Room 204',
  code: '739204',
  isActive: true,
  startedAt: '09:00 AM',
  secondsRemaining: 42,
  rotationSeconds: 60,
  lateAfterMinutes: 10,
  enforceGeofence: true,
  geofenceRadiusMeters: 50,
};

export const INITIAL_ROSTER: RosterAttendee[] = [
  {
    id: '11111111-1111-4111-8111-111111111001',
    studentCode: 'STU-1001',
    name: 'Hanna Tesfaye',
    email: 'hanna.t@university.edu',
    status: 'present',
    channel: 'qr',
    checkedInAt: '09:01 AM',
  },
  {
    id: '11111111-1111-4111-8111-111111111002',
    studentCode: 'STU-1008',
    name: 'Abel Girma',
    email: 'abel.g@university.edu',
    status: 'present',
    channel: 'code',
    checkedInAt: '09:02 AM',
  },
  {
    id: '11111111-1111-4111-8111-111111111003',
    studentCode: 'STU-1014',
    name: 'Selam Bekele',
    email: 'selam.b@university.edu',
    status: 'late',
    channel: 'code',
    checkedInAt: '09:14 AM',
  },
  {
    id: '11111111-1111-4111-8111-111111111004',
    studentCode: 'STU-1019',
    name: 'Yonas Alemu',
    email: 'yonas.a@university.edu',
    status: 'absent',
    checkedInAt: null,
  },
];

export const INITIAL_RECEIPTS: CheckInReceipt[] = [
  {
    id: 'rec-2',
    className: 'Database Systems',
    room: 'Lab 112',
    timestamp: 'Tue · 11:04 AM',
    status: 'present',
    channel: 'qr',
    codeUsed: '482915',
  },
  {
    id: 'rec-1',
    className: 'Data Structures & Algorithms',
    room: 'Hall B3',
    timestamp: 'Mon · 02:14 PM',
    status: 'late',
    channel: 'code',
    codeUsed: '519044',
  },
];
