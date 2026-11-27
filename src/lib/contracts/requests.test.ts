import { describe, expect, it } from 'vitest';
import {
  attendanceChannel,
  createExcuseRequestInput,
  reviewExcuseRequestInput,
} from './requests';

describe('excuse request contracts', () => {
  it('accepts a valid student excuse request payload', () => {
    const parsed = createExcuseRequestInput.safeParse({
      classId: 1,
      sessionDate: '2026-11-26',
      category: 'medical',
      reason: 'Scheduled dental appointment with clinic documentation.',
    });
    expect(parsed.success).toBe(true);
  });

  it('rejects short reasons or malformed session dates', () => {
    const parsed = createExcuseRequestInput.safeParse({
      classId: 1,
      sessionDate: '26-11-2026',
      category: 'personal',
      reason: 'Sick',
    });
    expect(parsed.success).toBe(false);
  });

  it('validates instructor review decisions and channels', () => {
    expect(
      reviewExcuseRequestInput.safeParse({
        requestId: 'req-101',
        decision: 'approved',
      }).success,
    ).toBe(true);
    expect(attendanceChannel.safeParse('qr').success).toBe(true);
    expect(attendanceChannel.safeParse('manual').success).toBe(false);
  });
});
