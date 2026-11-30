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

export interface RoleCapabilityItem {
  title: string;
  description: string;
  icon: OnboardingIconKey;
}

export const ROLE_CHOICES: RoleChoiceItem[] = [
  {
    value: 'teacher',
    title: 'Instructor / Faculty',
    badge: 'Manage courses & roll calls',
    icon: 'book',
    description:
      'Create courses with weekly schedules, enroll rosters, launch rotating QR check-ins, and review requests.',
  },
  {
    value: 'student',
    title: 'Student / Learner',
    badge: 'Request courses & scan QR',
    icon: 'graduation',
    description:
      'Find your instructor sections, request entry, scan live classroom QR codes, and submit excuses.',
  },
];

export const ROLE_CAPABILITIES: Record<AppRole, RoleCapabilityItem[]> = {
  teacher: [
    {
      title: 'Weekly course & roster control',
      description:
        'Add multiple class days and times, invite students 1-by-1 or via email list, and edit schedules anytime.',
      icon: 'calendar',
    },
    {
      title: 'Live rotating QR & 6-digit roll calls',
      description:
        'Start sessions in seconds with timed code rotation, late-threshold rules, and manual status overrides.',
      icon: 'bolt',
    },
    {
      title: 'Entry requests & documented excuses',
      description:
        'Approve students joining your course sections and review absence documentation from one inbox.',
      icon: 'file',
    },
  ],
  student: [
    {
      title: 'Section-accurate course requests',
      description:
        'Search by code, title, or instructor name so duplicate course codes map cleanly to your section.',
      icon: 'book',
    },
    {
      title: 'Under-3-second attendance check-in',
      description:
        'Scan your lecturer’s live QR display or enter the 6-digit classroom code with instant confirmation.',
      icon: 'qr',
    },
    {
      title: 'Standing metrics & absence notes',
      description:
        'See your personal attendance record, upcoming classes, and send excuse notes when you miss class.',
      icon: 'shield',
    },
  ],
};
