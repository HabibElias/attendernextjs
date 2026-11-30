'use client';

import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  Alarm1Stroke,
  CheckCircle1Stroke,
  MapMarker1Stroke,
  UserMultiple4Stroke,
} from '@lineiconshq/free-icons';
import type { DiscoverClassItem } from '@/lib/types/attender';

function StatusChip({ status }: { status: DiscoverClassItem['joinStatus'] }) {
  if (status === 'enrolled') {
    return (
      <span className="pill-badge badge-present text-[11px]">Enrolled</span>
    );
  }
  if (status === 'pending') {
    return <span className="pill-badge badge-late text-[11px]">Pending</span>;
  }
  if (status === 'rejected') {
    return (
      <span className="pill-badge badge-absent text-[11px]">Declined</span>
    );
  }
  return null;
}

function CardAction(props: {
  item: DiscoverClassItem;
  mode: 'multi-select' | 'instant-request';
  selected: boolean;
  submittingId: number | null;
  onToggleSelect: (item: DiscoverClassItem) => void;
  onRequestSingle: (item: DiscoverClassItem) => void;
}) {
  const {
    item,
    mode,
    selected,
    submittingId,
    onToggleSelect,
    onRequestSingle,
  } = props;
  const blocked =
    item.joinStatus === 'enrolled' || item.joinStatus === 'pending';

  if (mode === 'multi-select') {
    return (
      <button
        type="button"
        disabled={blocked}
        onClick={() => onToggleSelect(item)}
        className={`min-h-[38px] px-3 rounded-lg text-[12.5px] font-semibold inline-flex items-center gap-1.5 border transition-colors ${
          selected
            ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
            : 'bg-[var(--paper)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--primary)]'
        } disabled:opacity-50`}
      >
        {selected ? <Lineicons icon={CheckCircle1Stroke} size={14} /> : null}
        <span>{selected ? 'Selected' : 'Select'}</span>
      </button>
    );
  }

  const label =
    submittingId === item.id
      ? 'Requesting…'
      : item.joinStatus === 'pending'
        ? 'Requested'
        : item.joinStatus === 'enrolled'
          ? 'Enrolled'
          : 'Request Entry';

  return (
    <button
      type="button"
      disabled={blocked || submittingId === item.id}
      onClick={() => onRequestSingle(item)}
      className="button button-primary min-h-[38px] px-3.5 py-1.5 text-[12.5px] disabled:opacity-50"
    >
      {label}
    </button>
  );
}

function DiscoverMetaRow({ item }: { item: DiscoverClassItem }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 text-[12px] text-[var(--muted)]">
      <span className="inline-flex items-center gap-1">
        <Lineicons icon={MapMarker1Stroke} size={13} />
        {item.room || 'TBA'}
      </span>
      <span className="inline-flex items-center gap-1">
        <Lineicons icon={UserMultiple4Stroke} size={13} />
        {item.enrolledCount} enrolled
      </span>
      {item.schedules.map((s) => (
        <span key={s.id} className="inline-flex items-center gap-1">
          <Lineicons icon={Alarm1Stroke} size={12} />
          {s.day.slice(0, 3)} {s.start}–{s.end}
        </span>
      ))}
    </div>
  );
}

export function DiscoverCourseCard(props: {
  item: DiscoverClassItem;
  mode: 'multi-select' | 'instant-request';
  selected: boolean;
  submittingId: number | null;
  onToggleSelect: (item: DiscoverClassItem) => void;
  onRequestSingle: (item: DiscoverClassItem) => void;
}) {
  const { item, selected } = props;
  return (
    <div
      className={`rounded-xl border p-3.5 transition-colors ${
        selected
          ? 'border-[var(--primary)] bg-[var(--primary-subtle)]'
          : 'border-[var(--line)] bg-[var(--surface)]'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11.5px] font-mono font-bold px-2 py-0.5 rounded bg-[var(--primary-subtle)] text-[var(--primary)]">
              {item.code}
            </span>
            <StatusChip status={item.joinStatus} />
          </div>
          <h4 className="font-heading text-[14.5px] font-semibold text-[var(--ink)] mt-1">
            {item.name}
          </h4>
          <p className="text-[12.5px] font-medium text-[var(--muted-ink)] mt-0.5">
            Instructor: {item.instructor || 'Faculty'}
          </p>
        </div>
        <CardAction {...props} />
      </div>
      <DiscoverMetaRow item={item} />
    </div>
  );
}
