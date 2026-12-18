import type { ReactNode } from 'react';

/** Shared heading block for the auth card screens. */
export function AuthCardHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-7">
      <h1 className="font-heading font-bold text-[28px] sm:text-[32px] leading-tight tracking-[-0.02em] text-[var(--ink)]">
        {title}
      </h1>
      {children ? (
        <p className="font-body text-[16px] text-[var(--muted)] mt-2.5 leading-relaxed">
          {children}
        </p>
      ) : null}
    </div>
  );
}
