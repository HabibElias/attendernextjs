const formatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

/** Formats ISO timestamps consistently; empty or zero dates read as "Never". */
export function formatDateTime(iso?: string | null): string {
  if (!iso || iso.startsWith('0001-')) return 'Never';
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? 'Never' : formatter.format(date);
}

/** Describes a user agent string briefly, e.g. "Chrome on Windows". */
export function describeAgent(agent: string): string {
  if (!agent) return 'Unknown device';
  const browser =
    ['Edg', 'Chrome', 'Firefox', 'Safari'].find((b) => agent.includes(b)) ??
    'Browser';
  const os =
    ['Windows', 'Android', 'iPhone', 'Mac OS', 'Linux'].find((o) =>
      agent.includes(o),
    ) ?? 'unknown OS';
  return `${browser === 'Edg' ? 'Edge' : browser} on ${os}`;
}
