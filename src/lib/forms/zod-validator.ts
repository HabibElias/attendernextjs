import type { ZodType } from 'zod';

function formatIssuePath(path: PropertyKey[], rootValue: unknown): string {
  let cursor = rootValue;
  let out = '';
  for (let i = 0; i < path.length; i += 1) {
    const seg = path[i];
    if (typeof seg === 'symbol') continue;
    const asNum = typeof seg === 'number' ? seg : Number(seg);
    if (Array.isArray(cursor) && !Number.isNaN(asNum)) {
      out += `[${asNum}]`;
    } else {
      out += `${out.length > 0 ? '.' : ''}${String(seg)}`;
    }
    cursor =
      typeof cursor === 'object' && cursor !== null
        ? (cursor as Record<string | number, unknown>)[seg]
        : undefined;
  }
  return out;
}

export function zodFormValidator<T>(schema: ZodType<unknown>) {
  return ({ value }: { value: T }) => {
    const parsed = schema.safeParse(value);
    if (parsed.success) return undefined;
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = formatIssuePath(issue.path, value);
      if (key && !fields[key]) fields[key] = issue.message;
    }
    const summary =
      parsed.error.issues[0]?.message ?? 'Check highlighted fields.';
    return Object.keys(fields).length > 0 ? { form: summary, fields } : summary;
  };
}
