function isFinderZone(x: number, y: number) {
  return (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
}

function buildDataRects(value: string) {
  let seed = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    seed ^= value.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  const rects: { x: number; y: number }[] = [];
  for (let y = 0; y < 21; y += 1) {
    for (let x = 0; x < 21; x += 1) {
      if (isFinderZone(x, y)) continue;
      if (((seed ^ (x * 73 + y * 139)) >>> 0) % 11 < 5) rects.push({ x, y });
    }
  }
  return rects;
}

export function QrCodeMatrix({
  size = 260,
  value = '739204',
  inactive = false,
  label = 'Classroom check-in QR matrix',
}: {
  size?: number;
  value?: string;
  inactive?: boolean;
  label?: string;
}) {
  const cells = buildDataRects(value);
  return (
    <div
      style={{ width: '100%', maxWidth: size, aspectRatio: '1 / 1' }}
      className="relative p-4 rounded-2xl bg-white border border-[var(--line)] flex items-center justify-center shrink-0 overflow-hidden"
      role="img"
      aria-label={inactive ? `${label} (session closed)` : label}
    >
      <span className="absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-[var(--primary)] rounded-tl-sm" />
      <span className="absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-[var(--primary)] rounded-tr-sm" />
      <span className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-[var(--primary)] rounded-bl-sm" />
      <span className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-[var(--primary)] rounded-br-sm" />

      <svg
        viewBox="0 0 21 21"
        className={`w-full h-full ${inactive ? 'opacity-20' : ''}`}
        aria-hidden="true"
      >
        <path
          fill="#072b4a"
          d="M0 0h7v7H0V0zm1 1v5h5V1H1zm1 1h3v3H2V2zm12-2h7v7h-7V0zm1 1v5h5V1h-5zm1 1h3v3h-3V2zM0 14h7v7H0v-7zm1 1v5h5v-5H1zm1 1h3v3H2v-3z"
        />
        {cells.map((c) => (
          <rect
            key={`${c.x}-${c.y}`}
            x={c.x}
            y={c.y}
            width="0.92"
            height="0.92"
            rx="0.15"
            fill="#0f76b0"
          />
        ))}
      </svg>

      {inactive ? (
        <span className="absolute rounded-lg bg-[var(--surface)] border border-[var(--line-strong)] px-3 py-1.5 text-[12px] font-heading font-semibold text-[var(--ink)] shadow-sm">
          Session Closed
        </span>
      ) : null}
    </div>
  );
}
