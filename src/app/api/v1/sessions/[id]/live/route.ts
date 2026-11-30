import { httpResult } from '@/server/http/result';
import { loadSessionLiveDetail } from '@/server/dal/workspace';
import { BackendActionError } from '@/server/dal/errors';

export const runtime = 'nodejs';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  return httpResult(async () => {
    const { id } = await context.params;
    const sessionId = Number(id);
    if (!Number.isInteger(sessionId) || sessionId <= 0) {
      throw new BackendActionError('NOT_FOUND', 'Session not found.');
    }
    return loadSessionLiveDetail(sessionId);
  });
}
