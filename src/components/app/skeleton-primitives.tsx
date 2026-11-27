import type { ReactNode } from 'react';

export function SkeletonFrame({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div
      className="space-y-5 animate-pulse"
      aria-busy="true"
      aria-label={label}
    >
      {children}
    </div>
  );
}

export function SkeletonBone({ className = '' }: { className?: string }) {
  return <div className={`rounded bg-[var(--line)] ${className}`.trim()} />;
}

export function SkeletonMetricGrid({
  cols = 4,
  count = 4,
}: {
  cols?: 3 | 4;
  count?: number;
}) {
  const gridClass =
    cols === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 lg:grid-cols-4';

  return (
    <div className={`grid ${gridClass} gap-3.5`}>
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="app-card p-4 sm:p-5 space-y-2.5">
          <SkeletonBone className="h-3.5 w-24" />
          <SkeletonBone className="h-7 w-16" />
          <SkeletonBone className="h-3 w-32" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonDonutCard({ rows = 4 }: { rows?: number }) {
  return (
    <div className="app-card p-5 space-y-4">
      <SkeletonBone className="h-4 w-44" />
      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
        <div className="w-36 h-36 rounded-full border-[14px] border-[var(--line)] mx-auto sm:mx-0 flex items-center justify-center shrink-0">
          <SkeletonBone className="h-5 w-10" />
        </div>
        <div className="flex-1 space-y-2.5">
          {Array.from({ length: rows }).map((_, idx) => (
            <div key={idx} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <SkeletonBone className="w-3 h-3 rounded-full" />
                <SkeletonBone className="h-3.5 w-24" />
              </div>
              <SkeletonBone className="h-3.5 w-10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkeletonListCard({
  rows = 4,
  withActionPill = false,
}: {
  rows?: number;
  withActionPill?: boolean;
}) {
  return (
    <div className="app-card p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--line)]">
        <SkeletonBone className="h-4 w-44" />
        <SkeletonBone className="h-4 w-24" />
      </div>
      <div className="divide-y divide-[var(--line)]">
        {Array.from({ length: rows }).map((_, idx) => (
          <div
            key={idx}
            className="py-3 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <SkeletonBone className="w-9 h-9 rounded-full shrink-0" />
              <div className="space-y-1.5">
                <SkeletonBone className="h-3.5 w-32" />
                <SkeletonBone className="h-3 w-44" />
              </div>
            </div>
            <SkeletonBone
              className={
                withActionPill
                  ? 'h-10 w-32 rounded-lg'
                  : 'h-6 w-16 rounded-full'
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}
