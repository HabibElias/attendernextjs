import type {
  OnboardingGoal,
  WorkflowPreference,
} from '@/lib/contracts/profile';
import type { AppRole, ClassroomItem, LiveSessionState } from './app-data';
import type { UserProfileState } from './role-store';

export interface OnboardingSeedData {
  role?: AppRole;
  goal?: OnboardingGoal;
  preference?: WorkflowPreference;
  fullName?: string;
  email?: string;
  department?: string;
  courseName?: string;
  courseCode?: string;
  courseRoom?: string;
  completedAt?: string;
}

const SEED_STORAGE_KEY = 'attender-onboarding-seed';
const SEED_CHANGE_EVENT = 'attender-onboarding-seed-change';
let memorySeed: OnboardingSeedData | null = null;
let cachedRaw: string | null = null;
let cachedParsed: OnboardingSeedData | null = null;

export function readOnboardingSeed(): OnboardingSeedData | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(SEED_STORAGE_KEY);
    if (!raw) return memorySeed;
    if (raw === cachedRaw && cachedParsed) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = JSON.parse(raw) as OnboardingSeedData;
    return cachedParsed;
  } catch {
    return memorySeed;
  }
}

export function writeOnboardingSeed(patch: OnboardingSeedData): void {
  const prev = readOnboardingSeed();
  const next: OnboardingSeedData = { ...(prev ?? {}), ...patch };
  memorySeed = next;
  cachedParsed = next;
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    window.sessionStorage.setItem(SEED_STORAGE_KEY, serialized);
  } catch {
    // ignore storage errors in restricted contexts
  }
  window.dispatchEvent(new Event(SEED_CHANGE_EVENT));
}

export function clearOnboardingSeed(): void {
  memorySeed = null;
  cachedRaw = null;
  cachedParsed = null;
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(SEED_STORAGE_KEY);
  } catch {
    // ignore storage errors in restricted contexts
  }
  window.dispatchEvent(new Event(SEED_CHANGE_EVENT));
}

export function subscribeOnboardingSeed(onChange: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  window.addEventListener(SEED_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(SEED_CHANGE_EVENT, onChange);
}

const STARTER_METRICS = {
  teacher: { enrolledCount: 24, attendanceRate: 96.2 },
  student: { enrolledCount: 32, attendanceRate: 92.5 },
} as const;

function pickStr(value: string | undefined, fallback: string) {
  const clean = value?.trim();
  return clean || fallback;
}

export function buildStarterClass(
  seed: OnboardingSeedData,
  instructor: string,
): ClassroomItem | null {
  const code = pickStr(seed.courseCode, '').toUpperCase();
  const name = pickStr(seed.courseName, '');
  if (!code && !name) return null;
  const metrics =
    STARTER_METRICS[seed.role === 'student' ? 'student' : 'teacher'];
  return {
    id: 901,
    code: code || 'CS 101',
    name: name || 'Starter Classroom Course',
    room: pickStr(seed.courseRoom, 'Room 204'),
    instructor,
    enrolledCount: metrics.enrolledCount,
    schedules: [
      { id: 9011, day: 'Monday', start: '09:00', end: '10:30' },
      { id: 9012, day: 'Wednesday', start: '09:00', end: '10:30' },
    ],
    attendanceRate: metrics.attendanceRate,
    attendedCount: 1,
    totalSessions: 1,
    lastCheckIn: 'Starter template',
  };
}

function extractProfilePatch(
  base: UserProfileState,
  role: AppRole,
  seed: OnboardingSeedData | null,
): Partial<UserProfileState> {
  if (!seed?.completedAt || seed.role !== role) return {};
  return {
    name: pickStr(seed.fullName, base.name),
    email: pickStr(seed.email, base.email),
    department: pickStr(seed.department, base.department),
  };
}

export function mergeSeedProfile(
  base: UserProfileState,
  override: Partial<UserProfileState> | undefined,
  role: AppRole,
  seed: OnboardingSeedData | null,
): UserProfileState {
  const seeded = extractProfilePatch(base, role, seed);
  return { ...base, ...seeded, ...override };
}

export function mergeSeedClasses(
  classes: ClassroomItem[],
  instructor: string,
  seed: OnboardingSeedData | null,
): ClassroomItem[] {
  if (!seed?.completedAt) return classes;
  const starter = buildStarterClass(seed, instructor);
  if (!starter) return classes;
  const existingIdx = classes.findIndex(
    (c) => c.code.toLowerCase() === starter.code.toLowerCase(),
  );
  if (existingIdx >= 0) {
    return [
      classes[existingIdx],
      ...classes.filter((_, idx) => idx !== existingIdx),
    ];
  }
  return [starter, ...classes];
}

export function mergeSeedSession(
  baseSession: LiveSessionState,
  classes: ClassroomItem[],
  seed: OnboardingSeedData | null,
): LiveSessionState {
  if (!seed?.completedAt) return baseSession;
  const lead = classes[0];
  const flexible = seed.preference === 'flexible-lecture';
  const rotationSeconds = flexible ? 90 : baseSession.rotationSeconds;
  const patch: Partial<LiveSessionState> = {
    rotationSeconds,
    secondsRemaining: Math.min(baseSession.secondsRemaining, rotationSeconds),
    lateAfterMinutes: flexible ? 15 : baseSession.lateAfterMinutes,
    enforceGeofence: flexible ? false : baseSession.enforceGeofence,
  };
  if (lead && baseSession.id === 801) {
    return {
      ...baseSession,
      ...patch,
      classId: lead.id,
      className: lead.name,
      room: lead.room,
    };
  }
  return { ...baseSession, ...patch };
}
