import type { AppRole } from './app-data';

const ROLE_STORAGE_KEY = 'attender-mock-role';
const ROLE_CHANGE_EVENT = 'attender-mock-role-change';
let memoryRole: AppRole | null = null;

export function parseAppRole(value: string | null): AppRole | null {
  return value === 'student' || value === 'teacher' ? value : null;
}

export function readMockRole(urlRole: string | null): AppRole {
  const fromUrl = parseAppRole(urlRole);
  if (fromUrl) return fromUrl;
  if (typeof window === 'undefined') return 'teacher';
  try {
    const stored = parseAppRole(
      window.sessionStorage.getItem(ROLE_STORAGE_KEY),
    );
    if (stored) return stored;
  } catch {
    // ignore storage errors in restricted contexts
  }
  return memoryRole ?? 'teacher';
}

export function writeMockRole(role: AppRole): void {
  memoryRole = role;
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(ROLE_STORAGE_KEY, role);
  } catch {
    // ignore storage errors in restricted contexts
  }
  window.dispatchEvent(new Event(ROLE_CHANGE_EVENT));
}

export function clearMockRole(): void {
  memoryRole = null;
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(ROLE_STORAGE_KEY);
  } catch {
    // ignore storage errors in restricted contexts
  }
  window.dispatchEvent(new Event(ROLE_CHANGE_EVENT));
}

export function subscribeMockRole(onChange: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  window.addEventListener(ROLE_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(ROLE_CHANGE_EVENT, onChange);
}

export interface UserProfileState {
  name: string;
  email: string;
  department: string;
  code: string;
  photo: string;
}

export const DEFAULT_USER_PROFILES: Record<AppRole, UserProfileState> = {
  teacher: {
    name: 'Prof. Eleanor Vance',
    email: 'eleanor.vance@university.edu',
    department: 'Computer Science',
    code: 'FAC-0204',
    photo: '/images/avatars/prof-eleanor.jpg',
  },
  student: {
    name: 'David Miller',
    email: 'student@attender.com',
    department: 'B.Sc. Computer Science',
    code: 'STU-1042',
    photo: '/images/avatars/student-david.jpg',
  },
};
