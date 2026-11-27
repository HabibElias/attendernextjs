export interface StarterCoursePreset {
  code: string;
  name: string;
  room: string;
  department: string;
}

export const ONBOARDING_STEP_META = [
  {
    step: 1 as const,
    key: 'welcome',
    label: 'Welcome',
    illustration: '/images/illustrations/onboarding-welcome.jpg',
    alt: 'Professor and university students scanning a classroom QR display smoothly',
  },
  {
    step: 2 as const,
    key: 'personalize',
    label: 'Personalize',
    illustration: '/images/illustrations/onboarding-personalize.jpg',
    alt: 'Instructor and student collaborating through tailored classroom workflows',
  },
  {
    step: 3 as const,
    key: 'setup',
    label: 'Quick Setup',
    illustration: '/images/illustrations/onboarding-setup.jpg',
    alt: 'Course calendar cards and lecture schedule aligning into a clean workspace',
  },
  {
    step: 4 as const,
    key: 'ready',
    label: 'Ready',
    illustration: '/images/illustrations/onboarding-ready.jpg',
    alt: 'Pre-filled Attender dashboard with verified checkmarks and celebration scene',
  },
];

export const TEACHER_STARTER_PRESETS: StarterCoursePreset[] = [
  {
    code: 'CS 320',
    name: 'Computer Networks',
    room: 'Hall A2',
    department: 'Computer Science',
  },
  {
    code: 'MATH 201',
    name: 'Linear Algebra',
    room: 'Room 108',
    department: 'Mathematics',
  },
  {
    code: 'PHYS 105',
    name: 'Classical Mechanics',
    room: 'Lab 204',
    department: 'Applied Physics',
  },
];

export const STUDENT_STARTER_PRESETS: StarterCoursePreset[] = [
  {
    code: 'CS 301',
    name: 'Software Engineering',
    room: 'Room 204',
    department: 'B.Sc. Computer Science',
  },
  {
    code: 'CS 310',
    name: 'Database Systems',
    room: 'Lab 112',
    department: 'B.Sc. Computer Science',
  },
  {
    code: 'CS 204',
    name: 'Data Structures & Algorithms',
    room: 'Hall B3',
    department: 'B.Sc. Computer Science',
  },
];
