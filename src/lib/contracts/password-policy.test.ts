import { describe, expect, it } from 'vitest';
import { passwordScore, strongPassword } from './password-policy';
import { roleChangeInput } from './admin';

describe('password policy', () => {
  it('rejects short or simple passwords', () => {
    expect(strongPassword.safeParse('password123').success).toBe(false);
    expect(strongPassword.safeParse('alllowercase-long-1').success).toBe(false);
    expect(strongPassword.safeParse('Aaaaa-bbbbbb1').success).toBe(false);
  });

  it('accepts passwords meeting every rule', () => {
    expect(strongPassword.safeParse('Correct-Horse-42!').success).toBe(true);
    expect(passwordScore('Correct-Horse-42!')).toBe(6);
  });
});

describe('role change contract', () => {
  it('requires a justification', () => {
    const base = { toRole: 'teacher' as const };
    expect(roleChangeInput.safeParse({ ...base, reason: 'pls' }).success).toBe(
      false,
    );
    expect(
      roleChangeInput.safeParse({
        ...base,
        reason: 'Hired as adjunct lecturer',
      }).success,
    ).toBe(true);
  });
});
