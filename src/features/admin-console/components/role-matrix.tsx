import { Panel } from '@/components/ui/panel';
import type { RoleMatrixEntry } from '@/lib/types/security';

export function RoleMatrix({ matrix }: { matrix: RoleMatrixEntry[] }) {
  return (
    <Panel
      title="Role matrix"
      description="Least privilege: each role gets only the API permissions listed here."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {matrix.map((m) => (
          <div
            key={m.role}
            className="rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--paper)] p-3"
          >
            <p className="font-heading text-[14px] font-semibold capitalize text-[var(--ink)]">
              {m.role}
            </p>
            <p className="mb-2 text-[12px] text-[var(--muted)]">
              {m.description}
            </p>
            <ul className="max-h-48 space-y-0.5 overflow-y-auto font-mono text-[11px] text-[var(--ink)]">
              {m.permissions.map((p) => (
                <li key={p} className="break-all">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  );
}
