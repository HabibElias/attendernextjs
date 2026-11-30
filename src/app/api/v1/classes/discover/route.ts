import { httpResult } from '@/server/http/result';
import type { DiscoverClassItem } from '@/lib/types/attender';
import { goRequest } from '@/server/dal/go-client';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  return httpResult(async () => {
    const url = new URL(request.url);
    const q = url.searchParams.get('q')?.trim() ?? '';
    const suffix = q ? `?q=${encodeURIComponent(q)}` : '';
    const classes = await goRequest<DiscoverClassItem[]>(
      `/classes/discover${suffix}`,
    );
    return { items: classes ?? [] };
  });
}
