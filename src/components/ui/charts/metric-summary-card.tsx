type SummaryTone = 'default' | 'success' | 'primary' | 'warning';

const TONE_MAP: Record<SummaryTone, string> = {
  default: 'bg-[var(--surface)] border-[var(--line)]',
  success: 'bg-[var(--surface)] border-[var(--success)]/45',
  primary: 'bg-[var(--surface)] border-[var(--primary)]/45',
  warning: 'bg-[var(--surface)] border-[var(--warning)]/55',
};

export interface MetricSummaryProps {
  label: string;
  value: string;
  note: string;
  delta?: string;
  tone?: SummaryTone;
}

export function MetricSummaryCard({
  label,
  value,
  note,
  delta,
  tone = 'default',
}: MetricSummaryProps) {
  return (
    <div
      className={`rounded-[var(--radius)] border p-4 sm:p-5 flex flex-col justify-between gap-2 ${TONE_MAP[tone]}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-1.5">
        <p className="text-[12px] font-heading font-semibold text-[var(--muted)] leading-snug">
          {label}
        </p>
        {delta ? (
          <span className="rounded-full bg-[var(--paper)] border border-[var(--line)] px-2 py-0.5 text-[10.5px] font-heading font-semibold text-[var(--ink)] tabular-nums whitespace-nowrap shrink-0">
            {delta}
          </span>
        ) : null}
      </div>
      <p className="font-heading text-[24px] sm:text-[26px] font-bold tracking-tight text-[var(--ink)] tabular-nums">
        {value}
      </p>
      <p className="text-[12px] text-[var(--muted)] leading-snug">{note}</p>
    </div>
  );
}
