import type { ReactNode } from 'react';

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="font-heading text-[24px] font-bold tracking-tight text-[var(--ink)] sm:text-[28px]">
          {title}
        </h1>
        <p className="mt-1 max-w-2xl text-[14px] text-[var(--muted)]">
          {description}
        </p>
      </div>
      {action}
    </div>
  );
}
