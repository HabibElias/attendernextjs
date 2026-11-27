export type ExcuseCategory = 'medical' | 'academic' | 'personal' | 'other';
export type ExcuseStatus = 'pending' | 'approved' | 'rejected';

export interface AttendanceTrendPoint {
  label: string;
  present: number;
  late: number;
  excused: number;
  absent: number;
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

export type CalendarEventKind =
  'scheduled' | 'present' | 'late' | 'excused' | 'holiday';

export interface CalendarEventItem {
  id: string;
  date: string;
  courseCode: string;
  courseName: string;
  room: string;
  timeRange: string;
  kind: CalendarEventKind;
}

export const WEEKLY_ATTENDANCE_TREND: AttendanceTrendPoint[] = [
  { label: 'Wk 1', present: 24, late: 3, excused: 2, absent: 3 },
  { label: 'Wk 2', present: 26, late: 2, excused: 1, absent: 3 },
  { label: 'Wk 3', present: 22, late: 4, excused: 2, absent: 4 },
  { label: 'Wk 4', present: 27, late: 2, excused: 1, absent: 2 },
  { label: 'Wk 5', present: 25, late: 3, excused: 2, absent: 2 },
  { label: 'Wk 6', present: 28, late: 2, excused: 1, absent: 1 },
];

export const INITIAL_DIRECTORY: StudentDirectoryItem[] = [
  {
    id: 'dir-1',
    studentCode: 'STU-1001',
    name: 'Hanna Tesfaye',
    email: 'hanna.t@university.edu',
    courseCodes: ['CS 301', 'CS 310'],
    attendanceRate: 97.4,
    missedStreak: 0,
    lastSeen: 'Today · 09:01 AM',
  },
  {
    id: 'dir-2',
    studentCode: 'STU-1008',
    name: 'Abel Girma',
    email: 'abel.g@university.edu',
    courseCodes: ['CS 301', 'CS 204'],
    attendanceRate: 94.1,
    missedStreak: 0,
    lastSeen: 'Today · 09:02 AM',
  },
  {
    id: 'dir-3',
    studentCode: 'STU-1014',
    name: 'Selam Bekele',
    email: 'selam.b@university.edu',
    courseCodes: ['CS 301', 'CS 310'],
    attendanceRate: 86.2,
    missedStreak: 0,
    lastSeen: 'Today · 09:14 AM',
  },
  {
    id: 'dir-4',
    studentCode: 'STU-1019',
    name: 'Yonas Alemu',
    email: 'yonas.a@university.edu',
    courseCodes: ['CS 301', 'CS 204'],
    attendanceRate: 68.4,
    missedStreak: 3,
    lastSeen: '8 days ago',
  },
  {
    id: 'dir-5',
    studentCode: 'STU-1027',
    name: 'Blen Dawit',
    email: 'blen.d@university.edu',
    courseCodes: ['CS 301'],
    attendanceRate: 92.0,
    missedStreak: 0,
    lastSeen: 'Today · 09:03 AM',
  },
  {
    id: 'dir-6',
    studentCode: 'STU-1033',
    name: 'Nahom Tadesse',
    email: 'nahom.t@university.edu',
    courseCodes: ['CS 301', 'CS 310'],
    attendanceRate: 74.5,
    missedStreak: 2,
    lastSeen: '5 days ago',
  },
  {
    id: 'dir-7',
    studentCode: 'STU-1042',
    name: 'David Miller',
    email: 'student@attender.com',
    courseCodes: ['CS 301', 'CS 310', 'CS 204'],
    attendanceRate: 89.1,
    missedStreak: 0,
    lastSeen: 'Tue · 11:04 AM',
  },
];
