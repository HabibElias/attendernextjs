'use client';

import { useState } from 'react';
import type { AppRole, JoinRequestItem } from '@/lib/types/attender';

function StatusPill({ status }: { status: JoinRequestItem['status'] }) {
  const cls =
    status === 'approved'
      ? 'badge-present'
      : status === 'rejected'
        ? 'badge-absent'
        : 'badge-late';
  const label =
    status === 'approved'
      ? 'Approved'
      : status === 'rejected'
        ? 'Declined'
        : 'Pending';
  return <span className={`pill-badge ${cls} text-[11px]`}>{label}</span>;
}

function JoinRequestRow(props: {
  item: JoinRequestItem;
  role: AppRole;
  busyId: string | null;
  onDecision: (id: string, decision: 'approved' | 'rejected') => void;
}) {
  const { item, role, busyId, onDecision } = props;
  const isPending = item.status === 'pending';

  return (
    <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="min-w-0 space-y-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[var(--primary-subtle)] text-[var(--primary)]">
            {item.courseCode}
          </span>
          <span className="font-heading text-[14px] font-semibold text-[var(--ink)] truncate">
            {role === 'teacher' ? item.studentName : item.courseName}
          </span>
          <StatusPill status={item.status} />
        </div>
        <p className="text-[12.5px] text-[var(--muted)]">
          {role === 'teacher'
            ? `${item.studentCode} · ${item.studentEmail} · Section: ${item.courseName}`
            : `Instructor: ${item.instructor || 'Faculty'} · ${item.room}`}
        </p>
        {item.note ? (
          <p className="text-[12px] text-[var(--muted-ink)] italic">
            “{item.note}”
          </p>
        ) : null}
      </div>

      {role === 'teacher' && isPending ? (
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={busyId === item.id}
            onClick={() => onDecision(item.id, 'rejected')}
            className="button button-secondary min-h-[38px] px-3 py-1.5 text-[12.5px]"
          >
            Decline
          </button>
          <button
            type="button"
            disabled={busyId === item.id}
            onClick={() => onDecision(item.id, 'approved')}
            className="button button-primary min-h-[38px] px-3.5 py-1.5 text-[12.5px]"
          >
            {busyId === item.id ? 'Saving…' : 'Approve'}
          </button>
        </div>
      ) : (
        <span className="text-[12px] text-[var(--muted)] shrink-0">
          {item.createdAt}
        </span>
      )}
    </div>
  );
}

export function JoinRequestsPanel(props: {
  requests: JoinRequestItem[];
  role: AppRole;
  title?: string;
  onReview?: (
    requestId: string,
    decision: 'approved' | 'rejected',
  ) => Promise<unknown>;
}) {
  const {
    requests,
    role,
    title = role === 'teacher'
      ? 'Course Entry Requests'
      : 'My Course Entry Requests',
    onReview,
  } = props;
  const [busyId, setBusyId] = useState<string | null>(null);

  async function handleDecision(id: string, decision: 'approved' | 'rejected') {
    if (!onReview) return;
    setBusyId(id);
    await onReview(id, decision);
    setBusyId(null);
  }

  return (
    <section className="app-card p-5 space-y-2">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--line)]">
        <h2 className="font-heading text-[16px] font-semibold text-[var(--ink)]">
          {title} ({requests.length})
        </h2>
      </div>
      {requests.length === 0 ? (
        <p className="py-5 text-center text-[13px] text-[var(--muted)]">
          {role === 'teacher'
            ? 'No student entry requests waiting for review.'
            : 'You have not requested entry to any courses yet.'}
        </p>
      ) : (
        <div className="divide-y divide-[var(--line)]">
          {requests.map((item) => (
            <JoinRequestRow
              key={item.id}
              item={item}
              role={role}
              busyId={busyId}
              onDecision={handleDecision}
            />
          ))}
        </div>
      )}
    </section>
  );
}
