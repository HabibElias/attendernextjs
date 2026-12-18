import 'server-only';
import { cookies } from 'next/headers';

const MFA_COOKIE = 'attender_mfa_challenge';

/** Holds the first-factor proof in an HttpOnly cookie, never in page JS. */
export async function setMfaChallenge(token: string) {
  const jar = await cookies();
  jar.set(MFA_COOKIE, token, {
    httpOnly: true,
    sameSite: 'strict',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 5,
  });
}

export async function takeMfaChallenge() {
  const jar = await cookies();
  return jar.get(MFA_COOKIE)?.value ?? null;
}

export async function clearMfaChallenge() {
  const jar = await cookies();
  jar.delete(MFA_COOKIE);
}
