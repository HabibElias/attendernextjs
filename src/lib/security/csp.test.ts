import { describe, expect, it } from 'vitest';
import { buildCsp, createNonce } from './csp';

describe('content security policy', () => {
  it('binds scripts to the nonce and blocks framing', () => {
    const csp = buildCsp('abc123', false);
    expect(csp).toContain("script-src 'self' 'nonce-abc123' 'strict-dynamic'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).not.toContain('unsafe-eval');
    expect(csp).toContain('upgrade-insecure-requests');
  });

  it('only allows eval in development', () => {
    expect(buildCsp('n', true)).toContain("'unsafe-eval'");
  });

  it('creates unique nonces', () => {
    expect(createNonce()).not.toEqual(createNonce());
  });
});
