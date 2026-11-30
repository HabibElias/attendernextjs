import 'server-only';
import { cookies } from 'next/headers';

export const ACCESS_COOKIE = 'attender_access_token';
export const REFRESH_COOKIE = 'attender_refresh_token';

const BASE_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax' as const,
  path: '/',
  secure: process.env.NODE_ENV === 'production',
};

export async function getAccessToken() {
  const jar = await cookies();
  return jar.get(ACCESS_COOKIE)?.value ?? null;
}

export async function getRefreshToken() {
  const jar = await cookies();
  return jar.get(REFRESH_COOKIE)?.value ?? null;
}

export async function setAuthCookies(
  accessToken: string,
  refreshToken?: string,
) {
  const jar = await cookies();
  jar.set(ACCESS_COOKIE, accessToken, {
    ...BASE_COOKIE_OPTIONS,
    maxAge: 60 * 15,
  });
  if (refreshToken) {
    jar.set(REFRESH_COOKIE, refreshToken, {
      ...BASE_COOKIE_OPTIONS,
      maxAge: 60 * 60 * 24 * 7,
    });
  }
}

export async function trySetAuthCookies(
  accessToken: string,
  refreshToken?: string,
) {
  try {
    await setAuthCookies(accessToken, refreshToken);
  } catch {
    // Ignore read-only cookie errors during Server Component rendering.
  }
}

export async function clearAuthCookies() {
  try {
    const jar = await cookies();
    jar.delete(ACCESS_COOKIE);
    jar.delete(REFRESH_COOKIE);
  } catch {
    // Ignore read-only cookie errors during Server Component rendering.
  }
}
