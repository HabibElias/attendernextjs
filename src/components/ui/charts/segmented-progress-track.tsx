const TOTAL_TICKS = 22;

function fillColor(percent: number) {
  if (percent >= 88) return 'bg-[var(--success)]';
  if (percent >= 78) return 'bg-[var(--primary)]';
  return 'bg-[var(--warning)]';
}

export function SegmentedProgressTrack({
  label,
  percent,
  detail,
}: {
  label: string;
  percent: number;
  detail?: string;
}) {
  const filledCount = Math.round(
    (Math.max(0, Math.min(100, percent)) / 100) * TOTAL_TICKS,
  );
  const tone = fillColor(percent);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 text-[12.5px]">
        <span className="font-heading font-medium text-[var(--ink)] truncate">
          {label}
        </span>
        <div className="flex items-center gap-2 shrink-0 tabular-nums">
          {detail ? (
            <span className="text-[11.5px] text-[var(--muted)]">{detail}</span>
          ) : null}
          <span className="font-heading font-semibold text-[var(--ink)]">
            {percent.toFixed(1)}%
          </span>
        </div>
      </div>

      <div
        className="grid gap-1"
        style={{
          gridTemplateColumns: `repeat(${TOTAL_TICKS}, minmax(0, 1fr))`,
        }}
        aria-hidden="true"
      >
        {Array.from({ length: TOTAL_TICKS }, (_, idx) => (
          <span
            key={idx}
            className={`h-3.5 rounded-xs transition-colors ${
              idx < filledCount ? tone : 'bg-[var(--line)]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
