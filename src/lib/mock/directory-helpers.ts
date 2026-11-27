import type { StudentDirectoryItem } from './analytics-data';
import type { ClassroomItem } from './app-data';

export interface EnrollStudentPayload {
  email: string;
  name?: string;
  studentCode?: string;
  courseCodes: string[];
}

export function nameFromEmail(email: string): string {
  const local = email.split('@')[0] ?? 'Student';
  const parts = local
    .split(/[._-]+/)
    .map((part) => part.replace(/[^a-zA-Z0-9]/g, ''))
    .filter(Boolean);
  if (parts.length === 0) return 'New Student';
  return parts
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
    .join(' ');
}

export function parseBulkEmailTokens(raw: string): string[] {
  return Array.from(
    new Set(
      raw
        .split(/[\s,;]+/)
        .map((token) => token.trim().toLowerCase())
        .filter(Boolean),
    ),
  );
}

function addDelta(delta: Map<string, number>, codes: string[]) {
  for (const code of codes) delta.set(code, (delta.get(code) ?? 0) + 1);
}

function mergeStudentCourses(
  existing: StudentDirectoryItem,
  entry: EnrollStudentPayload,
) {
  const next = new Set(existing.courseCodes);
  const addedCodes: string[] = [];
  for (const code of entry.courseCodes) {
    if (!next.has(code)) {
      next.add(code);
      addedCodes.push(code);
    }
  }
  if (entry.name) existing.name = entry.name.trim();
  existing.courseCodes = Array.from(next);
  return addedCodes;
}

function buildNewStudent(
  entry: EnrollStudentPayload,
  seq: number,
): StudentDirectoryItem {
  const email = entry.email.trim().toLowerCase();
  return {
    id: `dir-${Date.now()}-${seq}`,
    studentCode: entry.studentCode ?? `STU-${seq}`,
    name: entry.name?.trim() || nameFromEmail(email),
    email,
    courseCodes: Array.from(new Set(entry.courseCodes)),
    attendanceRate: 100,
    missedStreak: 0,
    lastSeen: 'Just enrolled',
  };
}

export function applyStudentEnrollments(
  prevDirectory: StudentDirectoryItem[],
  prevClasses: ClassroomItem[],
  entries: EnrollStudentPayload[],
) {
  const byEmail = new Map(
    prevDirectory.map((s) => [s.email.toLowerCase(), { ...s }]),
  );
  const delta = new Map<string, number>();
  const created: StudentDirectoryItem[] = [];
  let updatedCount = 0;

  for (const entry of entries) {
    const email = entry.email.trim().toLowerCase();
    const existing = byEmail.get(email);
    if (existing) {
      addDelta(delta, mergeStudentCourses(existing, entry));
      updatedCount += 1;
    } else {
      const item = buildNewStudent(
        entry,
        1051 + prevDirectory.length + created.length,
      );
      created.push(item);
      byEmail.set(email, item);
      addDelta(delta, item.courseCodes);
    }
  }

  return {
    nextDirectory: [
      ...created,
      ...prevDirectory.map((s) => byEmail.get(s.email.toLowerCase()) ?? s),
    ],
    nextClasses: prevClasses.map((cls) => {
      const add = delta.get(cls.code) ?? 0;
      return add > 0 ? { ...cls, enrolledCount: cls.enrolledCount + add } : cls;
    }),
    addedCount: created.length,
    updatedCount,
  };
}
