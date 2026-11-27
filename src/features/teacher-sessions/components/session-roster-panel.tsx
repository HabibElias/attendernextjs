'use client';

import { useState } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { Download1Stroke, Search1Stroke } from '@lineiconshq/free-icons';
import { TablePagination } from '@/components/ui/data-table/table-pagination';
import type { AttendanceStatus, RosterAttendee } from '@/lib/mock/app-data';
import { RosterRow, RosterSummaryStrip } from './roster-row';

type RosterTab = 'all' | AttendanceStatus;
const PAGE_SIZE = 4;

export function exportRosterCsv(
  rows: RosterAttendee[],
  filename = 'attendance-roster.csv',
) {
  const header = 'ID,Name,Email,Channel,Status,CheckedInAt';
  const lines = rows.map(
    (r) =>
      `"${r.studentCode ?? '-'}","${r.name}","${r.email}",${r.channel ?? 'code'},${r.status},"${r.checkedInAt ?? '-'}"`,
  );
  const blob = new Blob([[header, ...lines].join('\n')], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function RosterFilterBar({
  filter,
  query,
  onFilter,
  onQuery,
  onExport,
}: {
  filter: RosterTab;
  query: string;
  onFilter: (next: RosterTab) => void;
  onQuery: (next: string) => void;
  onExport: () => void;
}) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <Tabs.Root value={filter} onValueChange={(v) => onFilter(v as RosterTab)}>
        <Tabs.List
          aria-label="Filter attendees"
          className="flex sm:inline-flex w-full sm:w-auto overflow-x-auto flex-nowrap items-center rounded-xl border border-[var(--line)] bg-[var(--paper)] p-1 gap-1"
        >
          {(['all', 'present', 'late', 'excused', 'absent'] as const).map(
            (tab) => (
              <Tabs.Tab
                key={tab}
                value={tab}
                className="flex-1 sm:flex-initial min-h-[44px] px-2 sm:px-2.5 rounded-lg text-[11.5px] sm:text-[12px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--surface)] data-[active]:text-[var(--ink)] data-[active]:shadow-xs transition-colors whitespace-nowrap shrink-0"
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Tabs.Tab>
            ),
          )}
        </Tabs.List>
      </Tabs.Root>

      <div className="flex flex-wrap items-center gap-2">
        <label className="relative flex-1 min-w-[180px]">
          <span className="sr-only">Search roster</span>
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]">
            <Lineicons icon={Search1Stroke} size={14} />
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search student..."
            className="field-input pl-9 min-h-[44px] py-2 text-[13px]"
          />
        </label>
        <button
          type="button"
          onClick={onExport}
          className="button button-secondary min-h-[44px] px-3.5 py-2 text-[13px] shrink-0"
        >
          <Lineicons icon={Download1Stroke} size={15} />
          <span>Export CSV</span>
        </button>
      </div>
    </div>
  );
}

function RosterRowsList({
  paged,
  onReset,
  onStatusChange,
}: {
  paged: RosterAttendee[];
  onReset: () => void;
  onStatusChange: (id: string, status: AttendanceStatus) => void;
}) {
  if (paged.length === 0) {
    return (
      <div className="py-8 text-center space-y-3">
        <p className="text-[14px] text-[var(--muted)]">
          No attendees match your current search or status filter.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="button button-secondary min-h-[44px] px-4 py-2 text-[13px]"
        >
          Reset filters
        </button>
      </div>
    );
  }
  return (
    <div className="divide-y divide-[var(--line)]">
      {paged.map((row) => (
        <RosterRow
          key={row.id}
          row={row}
          onChange={(status) => onStatusChange(row.id, status)}
        />
      ))}
    </div>
  );
}

function filterRosterRows(
  roster: RosterAttendee[],
  filter: RosterTab,
  query: string,
) {
  const q = query.toLowerCase();
  return roster.filter((r) => {
    const matchesTab = filter === 'all' || r.status === filter;
    const matchesQuery =
      r.name.toLowerCase().includes(q) ||
      (r.studentCode ?? '').toLowerCase().includes(q);
    return matchesTab && matchesQuery;
  });
}

export function SessionRosterPanel({
  className,
  isLive,
  roster,
  onStatusChange,
}: {
  className: string;
  isLive: boolean;
  roster: RosterAttendee[];
  onStatusChange: (id: string, status: AttendanceStatus) => void;
}) {
  const [filter, setFilter] = useState<RosterTab>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const visible = filterRosterRows(roster, filter, query);
  const paged = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section className="app-card p-5 space-y-4">
      <RosterSummaryStrip
        className={className}
        isLive={isLive}
        roster={roster}
      />
      <RosterFilterBar
        filter={filter}
        query={query}
        onFilter={(next) => {
          setFilter(next);
          setPage(1);
        }}
        onQuery={(next) => {
          setQuery(next);
          setPage(1);
        }}
        onExport={() => exportRosterCsv(roster)}
      />
      <RosterRowsList
        paged={paged}
        onStatusChange={onStatusChange}
        onReset={() => {
          setFilter('all');
          setQuery('');
          setPage(1);
        }}
      />
      <TablePagination
        page={page}
        totalItems={visible.length}
        pageSize={PAGE_SIZE}
        onPageChange={setPage}
      />
    </section>
  );
}
