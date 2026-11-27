export interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

type ComputedSlice = DonutSlice & {
  dash: number;
  gapOffset: number;
  pct: number;
};

function buildDonutSlices(slices: DonutSlice[]): {
  circumference: number;
  items: ComputedSlice[];
} {
  const total = Math.max(
    1,
    slices.reduce((sum, item) => sum + item.value, 0),
  );
  const circumference = 2 * Math.PI * 36;
  const items: ComputedSlice[] = [];
  let offset = 0;

  for (const slice of slices) {
    const dash = (slice.value / total) * circumference;
    items.push({
      ...slice,
      dash,
      gapOffset: -offset,
      pct: Math.round((slice.value / total) * 100),
    });
    offset += dash;
  }
  return { circumference, items };
}

function DonutSvg({
  circumference,
  items,
  centerValue,
  centerLabel,
}: {
  circumference: number;
  items: ComputedSlice[];
  centerValue: string;
  centerLabel: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${centerValue} ${centerLabel}: ${items.map((i) => `${i.label} ${i.value}`).join(', ')}`}
      className="relative w-[108px] h-[108px] shrink-0"
    >
      <svg
        viewBox="0 0 96 96"
        className="w-full h-full -rotate-90"
        aria-hidden="true"
      >
        {items.map((item) => (
          <circle
            key={item.label}
            cx="48"
            cy="48"
            r="36"
            fill="none"
            stroke={item.color}
            strokeWidth="12"
            strokeDasharray={`${item.dash} ${circumference}`}
            strokeDashoffset={item.gapOffset}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-heading text-[20px] font-bold text-[var(--ink)] tabular-nums leading-none">
          {centerValue}
        </span>
        <span className="text-[10.5px] text-[var(--muted)] mt-0.5">
          {centerLabel}
        </span>
      </div>
    </div>
  );
}

function DonutLegend({ items }: { items: ComputedSlice[] }) {
  return (
    <div className="flex-1 w-full space-y-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-center justify-between gap-2 text-[12.5px]"
        >
          <span className="inline-flex items-center gap-2 text-[var(--ink)]">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ background: item.color }}
            />
            <span>{item.label}</span>
          </span>
          <span className="tabular-nums font-heading font-semibold text-[var(--ink)]">
            {item.value}{' '}
            <span className="text-[var(--muted)] font-normal">
              ({item.pct}%)
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

export function AttendanceDonut({
  title,
  centerValue,
  centerLabel,
  slices,
}: {
  title: string;
  centerValue: string;
  centerLabel: string;
  slices: DonutSlice[];
}) {
  const { circumference, items } = buildDonutSlices(slices);

  return (
    <section className="app-card p-5 space-y-4">
      <h2 className="font-heading text-[16px] font-semibold text-[var(--ink)]">
        {title}
      </h2>
      <div className="flex flex-col sm:flex-row items-center gap-5">
        <DonutSvg
          circumference={circumference}
          items={items}
          centerValue={centerValue}
          centerLabel={centerLabel}
        />
        <DonutLegend items={items} />
      </div>
    </section>
  );
}
