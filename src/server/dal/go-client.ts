import 'server-only';
import { getServerEnv } from '@/lib/env/server';
import {
  clearAuthCookies,
  getAccessToken,
  getRefreshToken,
  trySetAuthCookies,
} from './cookies';
import { clientForwardHeaders } from './client-headers';
import { BackendActionError } from './errors';
import { mapFieldErrors, mapStatusCode, safeMessage } from './go-errors';

interface GoEnvelope<T> {
  success?: boolean;
  message?: string;
  code?: string;
  data?: T;
  errors?: { field: string; message: string }[];
}

export interface GoAuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface GoRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  auth?: boolean;
  retryOn401?: boolean;
}

function goApiBase(): string {
  const raw = getServerEnv().GO_API_URL.replace(/\/+$/, '');
  if (raw.endsWith('/api/v1')) return raw;
  if (raw.endsWith('/api')) return `${raw}/v1`;
  return `${raw}/api/v1`;
}

async function fetchJson(url: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(url, { ...init, cache: 'no-store' });
  } catch {
    throw new BackendActionError(
      'SERVICE_UNAVAILABLE',
      'Attendance backend is unavailable. Ensure attendergolang is running.',
    );
  }
}

async function readEnvelope<T>(res: Response): Promise<GoEnvelope<T>> {
  const text = await res.text();
  if (!text) return {};
  try {
    return JSON.parse(text) as GoEnvelope<T>;
  } catch {
    return {};
  }
}

async function refreshSessionTokens(): Promise<string | null> {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) return null;

  const res = await fetchJson(`${goApiBase()}/auth/refresh`, {
    method: 'POST',
    headers: {
      ...(await clientForwardHeaders()),
      'content-type': 'application/json',
    },
    body: JSON.stringify({ refreshToken }),
  });
  if (!res.ok) {
    await clearAuthCookies();
    return null;
  }

  const envelope = await readEnvelope<GoAuthTokens>(res);
  const nextAccess = envelope.data?.accessToken;
  if (!nextAccess) {
    await clearAuthCookies();
    return null;
  }
  await trySetAuthCookies(nextAccess, envelope.data?.refreshToken);
  return nextAccess;
}

async function resolveBearerToken(retryOn401: boolean): Promise<string> {
  const existing = await getAccessToken();
  if (existing) return existing;
  if (retryOn401) {
    const refreshed = await refreshSessionTokens();
    if (refreshed) return refreshed;
  }
  throw new BackendActionError(
    'UNAUTHENTICATED',
    'Please sign in to continue.',
  );
}

async function buildRequestInit(
  options: GoRequestOptions,
  token: string | null,
): Promise<RequestInit> {
  const headers = await clientForwardHeaders();
  if (options.body !== undefined) headers['content-type'] = 'application/json';
  if (token) headers.authorization = `Bearer ${token}`;
  return {
    method: options.method ?? 'GET',
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  };
}

function isAuthRetryNeeded(status: number, options: GoRequestOptions) {
  return (
    status === 401 && options.auth !== false && options.retryOn401 !== false
  );
}

function assertSuccess<T>(res: Response, envelope: GoEnvelope<T>): T {
  if (res.ok && envelope.success !== false) return envelope.data as T;
  throw new BackendActionError(
    mapStatusCode(res.status, envelope.code),
    safeMessage(res.status, envelope.message),
    mapFieldErrors(envelope.errors),
  );
}

export async function goRequest<T>(
  path: string,
  options: GoRequestOptions = {},
): Promise<T> {
  const token =
    options.auth === false
      ? null
      : await resolveBearerToken(options.retryOn401 !== false);
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const res = await fetchJson(
    `${goApiBase()}${normalizedPath}`,
    await buildRequestInit(options, token),
  );

  if (isAuthRetryNeeded(res.status, options)) {
    const refreshed = await refreshSessionTokens();
    if (refreshed) return goRequest<T>(path, { ...options, retryOn401: false });
    throw new BackendActionError(
      'UNAUTHENTICATED',
      'Your session expired. Please sign in again.',
    );
  }

  return assertSuccess(res, await readEnvelope<T>(res));
}
