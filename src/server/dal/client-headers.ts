import 'server-only';
import { headers } from 'next/headers';

/**
 * Forwards the browser's IP and user agent to the Go API so audit trails and
 * rate limits see the real client rather than the Next.js server.
 */
export async function clientForwardHeaders(): Promise<Record<string, string>> {
  try {
    const incoming = await headers();
    const out: Record<string, string> = {};
    const forwarded =
      incoming.get('x-forwarded-for') ?? incoming.get('x-real-ip');
    if (forwarded) out['x-forwarded-for'] = forwarded.split(',')[0].trim();
    const agent = incoming.get('user-agent');
    if (agent) out['x-forwarded-user-agent'] = agent.slice(0, 200);
    return out;
  } catch {
    return {};
  }
}
