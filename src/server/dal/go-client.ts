import 'server-only';
import { getServerEnv } from '@/lib/env/server';
import {
  clearAuthCookies,
  getAccessToken,
  getRefreshToken,
  trySetAuthCookies,
} from './cookies';
import { BackendActionError, type ActionFieldError } from './errors';

interface GoEnvelopeError {
  field: string;
  message: string;
}

interface GoEnvelope<T> {
  success?: boolean;
  message?: string;
  code?: string;
  data?: T;
  errors?: GoEnvelopeError[];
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

function mapStatusCode(status: number, envelopeCode?: string): string {
  const table: Record<number, string> = {
    401: 'UNAUTHENTICATED',
    403: 'FORBIDDEN',
    404: 'NOT_FOUND',
    409: 'CONFLICT',
    503: 'SERVICE_UNAVAILABLE',
  };
  if (table[status]) return table[status];
  if (status === 400 || status === 422) {
    return envelopeCode === 'CONFLICT' ? 'CONFLICT' : 'VALIDATION_FAILED';
  }
  return 'INTERNAL_ERROR';
}

function safeMessage(status: number, rawMessage?: string): string {
  if (status >= 500) return 'The request could not be completed.';
  const cleaned = rawMessage?.trim();
  if (cleaned && cleaned.length <= 180) return cleaned;
  const fallback: Record<number, string> = {
    401: 'Please sign in to continue.',
    403: 'Permission denied.',
    404: 'Resource not found.',
    409: 'Conflict with existing state.',
  };
  return fallback[status] ?? 'Check your request and try again.';
}

function mapFieldErrors(errors?: GoEnvelopeError[]): ActionFieldError[] {
  if (!errors?.length) return [];
  return errors.map((entry) => ({
    field: entry.field || 'form',
    code: 'INVALID_VALUE',
    message: entry.message,
  }));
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
    headers: { 'content-type': 'application/json' },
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

function buildRequestInit(
  options: GoRequestOptions,
  token: string | null,
): RequestInit {
  const headers: Record<string, string> = {};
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
    buildRequestInit(options, token),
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
