import type {
  AttendanceChannel,
  AttendanceStatus,
  LiveSessionState,
  RosterAttendee,
} from './app-data';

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

function makeAttendee(
  id: string,
  studentCode: string,
  name: string,
  meta: {
    status: AttendanceStatus;
    channel?: AttendanceChannel;
    checkedInAt: string | null;
  },
): RosterAttendee {
  return {
    id,
    studentCode,
    name,
    email: `${name.split(' ')[0]?.toLowerCase() ?? 'student'}@university.edu`,
    ...meta,
  };
}

export function snapshotClosedSession(
  session: LiveSessionState,
  courseCode: string,
  roster: RosterAttendee[],
): PastSessionRecord {
  const closedAt = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  return {
    id: session.id,
    classId: session.classId,
    courseCode,
    className: session.className,
    room: session.room,
    dateLabel: 'Today',
    timeRange: `${session.startedAt} – ${closedAt}`,
    rotationSeconds: session.rotationSeconds,
    lateAfterMinutes: session.lateAfterMinutes,
    enforceGeofence: session.enforceGeofence,
    geofenceRadiusMeters: session.geofenceRadiusMeters,
    roster,
  };
}

export function patchPastSessionAttendee(
  prev: PastSessionRecord[],
  sessionId: number,
  attendeeId: string,
  status: AttendanceStatus,
): PastSessionRecord[] {
  return prev.map((item) => {
    if (item.id !== sessionId) return item;
    return {
      ...item,
      roster: item.roster.map((row) =>
        row.id === attendeeId
          ? {
              ...row,
              status,
              channel: 'override' as const,
              checkedInAt:
                status === 'absent' ? null : (row.checkedInAt ?? 'Override'),
            }
          : row,
      ),
    };
  });
}

export const INITIAL_PAST_SESSIONS: PastSessionRecord[] = [
  {
    id: 794,
    classId: 2,
    courseCode: 'CS 310',
    className: 'Database Systems',
    room: 'Lab 112',
    dateLabel: 'Tue, Nov 24',
    timeRange: '11:00 AM – 12:30 PM',
    rotationSeconds: 60,
    lateAfterMinutes: 10,
    enforceGeofence: true,
    geofenceRadiusMeters: 50,
    roster: [
      makeAttendee('p794-1', 'STU-1001', 'Hanna Tesfaye', {
        status: 'present',
        channel: 'qr',
        checkedInAt: '11:02 AM',
      }),
      makeAttendee('p794-2', 'STU-1014', 'Selam Bekele', {
        status: 'present',
        channel: 'code',
        checkedInAt: '11:04 AM',
      }),
      makeAttendee('p794-3', 'STU-1033', 'Nahom Tadesse', {
        status: 'late',
        channel: 'code',
        checkedInAt: '11:13 AM',
      }),
      makeAttendee('p794-4', 'STU-1042', 'David Miller', {
        status: 'present',
        channel: 'qr',
        checkedInAt: '11:04 AM',
      }),
    ],
  },
  {
    id: 791,
    classId: 1,
    courseCode: 'CS 301',
    className: 'Software Engineering',
    room: 'Room 204',
    dateLabel: 'Mon, Nov 23',
    timeRange: '09:00 AM – 10:30 AM',
    rotationSeconds: 60,
    lateAfterMinutes: 10,
    enforceGeofence: true,
    geofenceRadiusMeters: 50,
    roster: [
      makeAttendee('p791-1', 'STU-1001', 'Hanna Tesfaye', {
        status: 'present',
        channel: 'qr',
        checkedInAt: '09:01 AM',
      }),
      makeAttendee('p791-2', 'STU-1008', 'Abel Girma', {
        status: 'present',
        channel: 'qr',
        checkedInAt: '09:02 AM',
      }),
      makeAttendee('p791-3', 'STU-1019', 'Yonas Alemu', {
        status: 'absent',
        checkedInAt: null,
      }),
      makeAttendee('p791-4', 'STU-1027', 'Blen Dawit', {
        status: 'excused',
        channel: 'override',
        checkedInAt: 'Excused',
      }),
    ],
  },
  {
    id: 788,
    classId: 3,
    courseCode: 'CS 204',
    className: 'Data Structures & Algorithms',
    room: 'Hall B3',
    dateLabel: 'Thu, Nov 19',
    timeRange: '02:00 PM – 03:30 PM',
    rotationSeconds: 30,
    lateAfterMinutes: 15,
    enforceGeofence: false,
    geofenceRadiusMeters: 100,
    roster: [
      makeAttendee('p788-1', 'STU-1008', 'Abel Girma', {
        status: 'present',
        channel: 'qr',
        checkedInAt: '02:03 PM',
      }),
      makeAttendee('p788-2', 'STU-1019', 'Yonas Alemu', {
        status: 'absent',
        checkedInAt: null,
      }),
      makeAttendee('p788-3', 'STU-1042', 'David Miller', {
        status: 'late',
        channel: 'code',
        checkedInAt: '02:11 PM',
      }),
    ],
  },
];
