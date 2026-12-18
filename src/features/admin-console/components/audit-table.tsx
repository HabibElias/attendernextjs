import Link from 'next/link';
import { StateMessage } from '@/components/ui/state-message';
import { TonePill } from '@/components/ui/tone-pill';
import { formatDateTime } from '@/lib/format-date';
import type { AuditEntry } from '@/lib/types/security';

const OUTCOME = {
  success: 'success',
  failure: 'danger',
  denied: 'warning',
} as const;

export function AuditTable({
  entries,
  olderHref,
}: {
  entries: AuditEntry[];
  olderHref: string | null;
}) {
  if (entries.length === 0) {
    return (
      <StateMessage
        title="No audit events"
        body="No entries match these filters."
      />
    );
  }
  return (
    <>
      <ul className="divide-y divide-[var(--line)] rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)]">
        {entries.map((e) => (
          <li key={e.id} className="p-3 text-[13px]">
            <div className="flex flex-wrap items-center gap-2">
              <TonePill tone={OUTCOME[e.outcome]}>{e.outcome}</TonePill>
              <span className="font-mono text-[12px] text-[var(--ink)]">
                {e.category}.{e.action}
              </span>
              <span className="ml-auto text-[12px] text-[var(--muted)]">
                #{e.id} · {formatDateTime(e.occurredAt)}
              </span>
            </div>
            <p className="mt-1 break-all text-[12px] text-[var(--muted)]">
              {e.actorEmail || e.actorId || 'system'} · {e.ip || 'no IP'}
              {e.resource ? ` · ${e.resource}` : ''}
            </p>
            {e.details ? (
              <details className="mt-1">
                <summary className="cursor-pointer text-[12px] text-[var(--primary)]">
                  Details
                </summary>
                <pre className="mt-1 overflow-x-auto rounded bg-[var(--paper)] p-2 text-[11px]">
                  {JSON.stringify(e.details, null, 2)}
                </pre>
              </details>
            ) : null}
          </li>
        ))}
      </ul>
      {olderHref ? (
        <div className="mt-4">
          <Link
            href={olderHref}
            className="button button-secondary min-h-[40px] px-4"
          >
            Older entries
          </Link>
        </div>
      ) : null}
    </>
  );
}
