export function SemiCircleGauge({
  percent,
  label,
  delta,
}: {
  percent: number;
  label: string;
  delta: string;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const arcLength = Math.PI * 52;
  const filled = arcLength * (1 - clamped / 100);

  return (
    <div
      role="img"
      aria-label={`${label}: ${clamped.toFixed(0)} percent (${delta})`}
      className="flex flex-col items-center text-center"
    >
      <div className="relative w-[156px] h-[88px]">
        <svg viewBox="0 0 130 75" className="w-full h-full" aria-hidden="true">
          <path
            d="M 13 65 A 52 52 0 0 1 117 65"
            fill="none"
            stroke="var(--line)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 13 65 A 52 52 0 0 1 117 65"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={arcLength}
            strokeDashoffset={filled}
          />
        </svg>
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
          <span className="text-[11px] font-heading font-medium text-[var(--muted)]">
            {label}
          </span>
          <span className="font-heading text-[24px] font-bold leading-none text-[var(--ink)] tabular-nums mt-0.5">
            {clamped.toFixed(0)}%
          </span>
        </div>
      </div>
      <span className="mt-2.5 rounded-full bg-[var(--success-subtle)] text-[var(--success-ink)] px-2.5 py-0.5 text-[11px] font-heading font-semibold tabular-nums">
        {delta}
      </span>
    </div>
  );
}
