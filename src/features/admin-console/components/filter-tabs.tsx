import Link from 'next/link';
import { cn } from '@/lib/utils';

/** Link-based filter chips; the URL carries the filter so it survives reloads. */
export function FilterTabs({
  base,
  param,
  current,
  options,
}: {
  base: string;
  param: string;
  current: string;
  options: { value: string; label: string }[];
}) {
  return (
    <div role="tablist" className="mb-4 flex flex-wrap gap-2">
      {options.map((o) => (
        <Link
          key={o.value}
          role="tab"
          aria-selected={current === o.value}
          href={o.value ? `${base}?${param}=${o.value}` : base}
          className={cn(
            'inline-flex min-h-[36px] items-center rounded-full border px-3 text-[13px] font-semibold',
            current === o.value
              ? 'border-[var(--primary)] bg-[var(--primary-subtle)] text-[var(--primary)]'
              : 'border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)]',
          )}
        >
          {o.label}
        </Link>
      ))}
    </div>
  );
}
