import 'server-only';

/**
 * CSRF defense in depth for cookie-authenticated route handlers: state-changing
 * requests must come from this site's own origin (SameSite cookies are layer one).
 */
export function assertSameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin' && site !== 'none') {
    throw new Error('FORBIDDEN');
  }
  if (!origin) return;
  const host =
    request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  let originHost = '';
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new Error('FORBIDDEN');
  }
  if (!host || originHost !== host) throw new Error('FORBIDDEN');
}
