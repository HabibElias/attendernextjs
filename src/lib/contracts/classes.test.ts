import { describe, expect, it } from 'vitest';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import {
  addSingleStudentInput,
  bulkStudentsInput,
  createClassInput,
  createJoinRequestInput,
  reviewJoinRequestInput,
  updateClassInput,
} from './classes';
import { setupProfileInput } from './profile';

describe('class creation and edit contracts', () => {
  it('validates multi-schedule course with instructor and optional student', () => {
    const parsed = createClassInput.safeParse({
      code: 'cs 301',
      name: 'Software Engineering',
      room: 'Bldg 2 Room 204',
      instructorName: 'Dr. Abebe Kebede',
      schedules: [
        { day: 'Monday', start: '09:00', end: '10:30' },
        { day: 'Wednesday', start: '09:00', end: '10:30' },
      ],
      initialStudent: {
        email: 'hana@university.edu',
      },
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.code).toBe('CS 301');
      expect(parsed.data.schedules).toHaveLength(2);
    }
  });

  it('rejects schedules whose end time precedes or equals start time', () => {
    const parsed = updateClassInput.safeParse({
      classId: 4,
      code: 'CS 301',
      name: 'Software Engineering',
      icon: '0xe001',
      schedules: [{ day: 'Monday', start: '11:00', end: '10:00' }],
    });
    expect(parsed.success).toBe(false);
  });
});

describe('enrollment, join requests and onboarding contracts', () => {
  it('supports classIds on enrollment and join request review schemas', () => {
    expect(
      addSingleStudentInput.safeParse({
        email: 'meron@university.edu',
        classIds: [2],
      }).success,
    ).toBe(true);
    expect(
      bulkStudentsInput.safeParse({
        emails: ['a@uni.edu', 'b@uni.edu'],
        classIds: [2],
      }).success,
    ).toBe(true);
    expect(
      createJoinRequestInput.safeParse({ classId: 5, note: 'Section B' })
        .success,
    ).toBe(true);
    expect(
      reviewJoinRequestInput.safeParse({
        requestId: 'req-9',
        decision: 'approved',
      }).success,
    ).toBe(true);
  });

  it('supports student onboarding requests and teacher skip setup', () => {
    expect(
      setupProfileInput.safeParse({ role: 'teacher', department: 'CS' })
        .success,
    ).toBe(true);
    expect(
      setupProfileInput.safeParse({
        role: 'student',
        requestedClassIds: [1, 3],
      }).success,
    ).toBe(true);
  });

  it('formats array issue paths cleanly for TanStack Form fields', () => {
    const validator = zodFormValidator(createClassInput);
    const out = validator({
      value: {
        name: 'Algorithms',
        icon: 'default',
        schedules: [{ day: 'Monday', start: '11:00', end: '10:00' }],
      },
    });
    expect(typeof out).toBe('object');
    if (out && typeof out === 'object') {
      expect(out.fields['schedules[0].end']).toBe(
        'End time must be after start time.',
      );
    }
  });
});
