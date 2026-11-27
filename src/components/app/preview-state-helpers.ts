import type {
  AttendanceChannel,
  AttendanceStatus,
  CheckInReceipt,
  ClassroomItem,
  LiveSessionState,
  RosterAttendee,
  StartSessionConfig,
} from '@/lib/mock/app-data';
import type {
  ExcuseCategory,
  ExcuseRequestItem,
  StudentDirectoryItem,
} from '@/lib/mock/analytics-data';

export function makeSixDigitCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function formatCurrentTime() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function validateMockCheckIn(
  code: string,
  session: LiveSessionState,
  receipts: CheckInReceipt[],
  distanceMeters = 14,
) {
  const clean = code.trim().toUpperCase();
  if (!session.isActive || clean !== session.code) {
    return {
      ok: false as const,
      clean,
      message: 'Code expired or does not match an active classroom session.',
    };
  }
  if (
    session.enforceGeofence &&
    distanceMeters > session.geofenceRadiusMeters
  ) {
    return {
      ok: false as const,
      clean,
      message: `Location check failed: ${distanceMeters}m from ${session.room} exceeds the ${session.geofenceRadiusMeters}m classroom geofence.`,
    };
  }
  const alreadyChecked = receipts.some(
    (r) =>
      r.sessionId === session.id ||
      (r.className === session.className && r.codeUsed === clean),
  );
  if (alreadyChecked) {
    return {
      ok: false as const,
      clean,
      message:
        'Duplicate check-in rejected: attendance already recorded for this session.',
    };
  }
  const geoNote = session.enforceGeofence
    ? ` · Verified within ${distanceMeters}m`
    : '';
  return {
    ok: true as const,
    clean,
    message: `Marked present for ${session.className} (${session.room})${geoNote}.`,
  };
}

export function buildStartedSession(
  classes: ClassroomItem[],
  input: number | StartSessionConfig,
): LiveSessionState {
  const cfg: StartSessionConfig =
    typeof input === 'number' ? { classId: input } : input;
  const picked = classes.find((c) => c.id === cfg.classId) ?? classes[0];
  const rotationSeconds = cfg.rotationSeconds ?? 60;
  return {
    id: Date.now(),
    classId: picked ? picked.id : cfg.classId,
    className: picked ? picked.name : 'Course Session',
    room: picked ? picked.room : 'Room TBA',
    code: makeSixDigitCode(),
    isActive: true,
    startedAt: formatCurrentTime(),
    secondsRemaining: rotationSeconds,
    rotationSeconds,
    lateAfterMinutes: cfg.lateAfterMinutes ?? 10,
    enforceGeofence: cfg.enforceGeofence ?? true,
    geofenceRadiusMeters: cfg.geofenceRadiusMeters ?? 50,
  };
}

export function buildCourseRoster(
  course: ClassroomItem | undefined,
  directory: StudentDirectoryItem[],
): RosterAttendee[] {
  if (!course) return [];
  return directory
    .filter((s) => s.courseCodes.includes(course.code))
    .map((student) => ({
      id: `${course.id}-${student.id}`,
      studentCode: student.studentCode,
      name: student.name,
      email: student.email,
      status: 'absent',
      checkedInAt: null,
    }));
}

export function applyAttendeePatch(
  prev: RosterAttendee[],
  id: string,
  status: AttendanceStatus,
) {
  return prev.map((row) =>
    row.id === id
      ? {
          ...row,
          status,
          channel: 'override' as const,
          checkedInAt:
            status === 'absent'
              ? null
              : status === 'excused'
                ? 'Excused'
                : (row.checkedInAt ?? formatCurrentTime()),
        }
      : row,
  );
}

export function createCheckInEntry(
  session: LiveSessionState,
  clean: string,
  channel: AttendanceChannel = 'code',
): CheckInReceipt {
  return {
    id: `rec-${Date.now()}`,
    sessionId: session.id,
    className: session.className,
    room: session.room,
    timestamp: `Today · ${formatCurrentTime()}`,
    status: 'present',
    channel,
    codeUsed: clean,
  };
}

export function upsertStudentRosterEntry(
  prev: RosterAttendee[],
  channel: AttendanceChannel = 'code',
): RosterAttendee[] {
  const checkedTime = formatCurrentTime();
  if (prev.some((row) => row.studentCode === 'STU-1042')) {
    return prev.map((row) =>
      row.studentCode === 'STU-1042'
        ? { ...row, status: 'present', channel, checkedInAt: checkedTime }
        : row,
    );
  }
  return [
    {
      id: `student-${Date.now()}`,
      studentCode: 'STU-1042',
      name: 'David Miller',
      email: 'student@attender.com',
      status: 'present',
      channel,
      checkedInAt: checkedTime,
    },
    ...prev,
  ];
}

export function createRequestEntry(
  course: ClassroomItem,
  payload: { sessionDate: string; category: ExcuseCategory; reason: string },
): ExcuseRequestItem {
  return {
    id: `req-${Date.now()}`,
    studentCode: 'STU-1042',
    studentName: 'David Miller',
    courseCode: course.code,
    courseName: course.name,
    sessionDate: payload.sessionDate,
    submittedAt: 'Just now',
    category: payload.category,
    reason: payload.reason,
    status: 'pending',
  };
}
