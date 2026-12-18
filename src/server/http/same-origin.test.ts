import { describe, expect, it } from 'vitest';
import { assertSameOrigin } from './same-origin';

function req(headers: Record<string, string>) {
  return new Request('http://localhost:3000/api/v1/x', {
    method: 'POST',
    headers,
  });
}

describe('assertSameOrigin', () => {
  it('allows same-origin requests', () => {
    expect(() =>
      assertSameOrigin(
        req({ origin: 'http://localhost:3000', host: 'localhost:3000' }),
      ),
    ).not.toThrow();
  });

  it('rejects cross-site requests', () => {
    expect(() =>
      assertSameOrigin(
        req({ origin: 'https://evil.example', host: 'localhost:3000' }),
      ),
    ).toThrow('FORBIDDEN');
    expect(() =>
      assertSameOrigin(req({ 'sec-fetch-site': 'cross-site' })),
    ).toThrow('FORBIDDEN');
  });
});
