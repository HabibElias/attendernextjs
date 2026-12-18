import { z } from 'zod';
import { httpResult, readJson } from '@/server/http/result';
import type { StudentLookupItem } from '@/lib/types/attender';
import { goRequest } from '@/server/dal/go-client';
import { assertSameOrigin } from '@/server/http/same-origin';

export const runtime = 'nodejs';

const lookupPayload = z.strictObject({
  emails: z.array(z.string().trim().email()).min(1).max(100),
});

export async function POST(request: Request) {
  return httpResult(async () => {
    assertSameOrigin(request);
    const body = lookupPayload.parse(await readJson(request));
    const items = await goRequest<StudentLookupItem[]>(
      '/classes/students/lookup',
      {
        method: 'POST',
        body,
      },
    );
    return { items: items ?? [] };
  });
}
