import type {
  OnboardingGoal,
  WorkflowPreference,
} from '@/lib/contracts/profile';
import type { AppRole } from './app-data';
export {
  ONBOARDING_STEP_META,
  STUDENT_STARTER_PRESETS,
  TEACHER_STARTER_PRESETS,
  type StarterCoursePreset,
} from './onboarding-presets';

export type OnboardingIconKey =
  | 'book'
  | 'graduation'
  | 'bolt'
  | 'shield'
  | 'calendar'
  | 'file'
  | 'qr'
  | 'clock'
  | 'lock';

export interface RoleChoiceItem {
  value: AppRole;
  title: string;
  description: string;
  badge: string;
  icon: OnboardingIconKey;
}

export interface GoalChoiceItem {
  value: OnboardingGoal;
  title: string;
  description: string;
  icon: OnboardingIconKey;
}

export interface PreferenceChoiceItem {
  value: WorkflowPreference;
  title: string;
  description: string;
  badge: string;
  icon: OnboardingIconKey;
}

export const ROLE_CHOICES: RoleChoiceItem[] = [
  {
    value: 'teacher',
    title: 'Instructor / Faculty',
    badge: 'Manage & launch roll calls',
    icon: 'book',
    description:
      'Create courses, start rotating QR check-ins, spot at-risk students, and review excuses.',
  },
  {
    value: 'student',
    title: 'Student / Learner',
    badge: 'Scan & track standing',
    icon: 'graduation',
    description:
      'Scan classroom QR codes in under 3 seconds, check weekly schedules, and track standing.',
  },
];

export const GOAL_CHOICES: Record<AppRole, GoalChoiceItem[]> = {
  teacher: [
    {
      value: 'fast-qr',
      title: 'Run fast live QR roll calls',
      description:
        'Project rotating codes at lecture start without slowing down class.',
      icon: 'bolt',
    },
    {
      value: 'at-risk-alerts',
      title: 'Spot at-risk students early',
      description:
        'Surface attendance dips below 80% before midterms and finals.',
      icon: 'shield',
    },
    {
      value: 'excuse-review',
      title: 'Automate excuse reviews',
      description:
        'Approve documented absence notes and keep clean registrar logs.',
      icon: 'file',
    },
  ],
  student: [
    {
      value: 'instant-checkin',
      title: 'Check in under 3 seconds',
      description:
        'Scan classroom QR displays or enter 6-digit codes reliably in seat.',
      icon: 'qr',
    },
    {
      value: 'standing-goal',
      title: 'Protect >= 85% attendance',
      description:
        'Monitor term standing per course with instant verified receipts.',
      icon: 'shield',
    },
    {
      value: 'weekly-schedule',
      title: 'Organize my weekly schedule',
      description:
        'View weekly class meetings, rooms, and excuse updates together.',
      icon: 'calendar',
    },
  ],
};

export const PREFERENCE_CHOICES: Record<AppRole, PreferenceChoiceItem[]> = {
  teacher: [
    {
      value: 'strict-geofence',
      title: 'Strict Classroom Guard',
      badge: '60s QR · 50m Geofence ON',
      description:
        'Fast rotating codes every minute with 10-minute late cutoff and room verification.',
      icon: 'lock',
    },
    {
      value: 'flexible-lecture',
      title: 'Flexible Lecture Hall',
      badge: '90s QR · 15m Grace Window',
      description:
        'Roomier scan interval tailored for large amphitheaters with relaxed geofence.',
      icon: 'clock',
    },
  ],
  student: [
    {
      value: 'camera-qr',
      title: 'Camera QR Scanner First',
      badge: 'Instant scan focus',
      description:
        'Open straight into live camera scanning whenever an instructor launches class.',
      icon: 'qr',
    },
    {
      value: 'backup-code',
      title: '6-Digit Code & Timetable',
      badge: 'Rapid code + weekly alerts',
      description:
        'Keep the numeric session entry front and center alongside weekly class times.',
      icon: 'bolt',
    },
  ],
};
