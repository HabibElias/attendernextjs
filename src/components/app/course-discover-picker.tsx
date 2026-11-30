'use client';

import { Lineicons } from '@lineiconshq/react-lineicons';
import { Search1Stroke } from '@lineiconshq/free-icons';
import { Input } from '@/components/ui/input';
import type { DiscoverClassItem } from '@/lib/types/attender';
import { DiscoverCourseCard } from './discover-course-card';
import { useDiscoverState } from './use-discover-classes';

function DiscoverResultsList(props: {
  loading: boolean;
  items: DiscoverClassItem[];
  mode: 'multi-select' | 'instant-request';
  selectedIds: number[];
  submittingId: number | null;
  onToggleId?: (id: number) => void;
  onRequestSingle: (item: DiscoverClassItem) => void;
}) {
  const {
    loading,
    items,
    mode,
    selectedIds,
    submittingId,
    onToggleId,
    onRequestSingle,
  } = props;
  if (loading) {
    return (
      <p className="text-[13px] text-[var(--muted)] py-6 text-center">
        Searching available course sections…
      </p>
    );
  }
  if (items.length === 0) {
    return (
      <p className="text-[13px] text-[var(--muted)] py-6 text-center">
        No matching courses found yet.
      </p>
    );
  }
  return (
    <>
      {items.map((item) => (
        <DiscoverCourseCard
          key={item.id}
          item={item}
          mode={mode}
          selected={selectedIds.includes(item.id)}
          submittingId={submittingId}
          onToggleSelect={(row) => onToggleId?.(row.id)}
          onRequestSingle={onRequestSingle}
        />
      ))}
    </>
  );
}

function DiscoverSearchBar(props: {
  query: string;
  note: string;
  showNote: boolean;
  onQuery: (v: string) => void;
  onNote: (v: string) => void;
}) {
  const { query, note, showNote, onQuery, onNote } = props;
  return (
    <>
      <div className="relative">
        <Lineicons
          icon={Search1Stroke}
          size={15}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
        />
        <Input
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search course code, title, or instructor name…"
          className="pl-9"
        />
      </div>
      {showNote ? (
        <Input
          value={note}
          onChange={(e) => onNote(e.target.value)}
          placeholder="Optional note to instructor (e.g. Section B transfer)"
        />
      ) : null}
    </>
  );
}

function DiscoverErrorBanner({
  error,
  onRetry,
}: {
  error: string;
  onRetry: () => void;
}) {
  return (
    <div className="rounded-lg bg-[var(--danger-subtle)] text-[var(--danger-ink)] px-3 py-2 text-[13px] flex items-center justify-between gap-2">
      <span>{error}</span>
      <button
        type="button"
        onClick={onRetry}
        className="text-[12px] font-semibold underline shrink-0"
      >
        Retry
      </button>
    </div>
  );
}

export function CourseDiscoverPicker(props: {
  mode: 'multi-select' | 'instant-request';
  selectedIds?: number[];
  onToggleId?: (classId: number) => void;
  onRequestJoin?: (
    classId: number,
    note?: string,
  ) => Promise<{ ok: boolean; error?: string }>;
}) {
  const { mode, selectedIds = [], onToggleId, onRequestJoin } = props;
  const state = useDiscoverState(onRequestJoin);

  return (
    <div className="space-y-3">
      <DiscoverSearchBar
        query={state.query}
        note={state.note}
        showNote={mode === 'instant-request'}
        onQuery={(v) => state.refresh(v)}
        onNote={state.setNote}
      />
      {state.error ? (
        <DiscoverErrorBanner
          error={state.error}
          onRetry={() => state.refresh()}
        />
      ) : null}
      <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-0.5">
        <DiscoverResultsList
          loading={state.loading}
          items={state.items}
          mode={mode}
          selectedIds={selectedIds}
          submittingId={state.submittingId}
          onToggleId={onToggleId}
          onRequestSingle={state.requestSingle}
        />
      </div>
    </div>
  );
}
