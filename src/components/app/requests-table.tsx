'use client';

import { useState } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { Search1Stroke } from '@lineiconshq/free-icons';
import { RequestRow } from '@/components/app/request-row-card';
import { TablePagination } from '@/components/ui/data-table/table-pagination';
import type {
  ExcuseRequestItem,
  ExcuseStatus,
} from '@/lib/mock/analytics-data';
import type { AppRole } from '@/lib/mock/app-data';

type RequestFilter = 'all' | ExcuseStatus;
const PAGE_SIZE = 4;

function RequestFilterToolbar({
  filter,
  query,
  onFilter,
  onQuery,
}: {
  filter: RequestFilter;
  query: string;
  onFilter: (next: RequestFilter) => void;
  onQuery: (next: string) => void;
}) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <Tabs.Root
        value={filter}
        onValueChange={(v) => onFilter(v as RequestFilter)}
      >
        <Tabs.List className="flex sm:inline-flex w-full sm:w-auto overflow-x-auto flex-nowrap items-center rounded-xl border border-[var(--line)] bg-[var(--paper)] p-1 gap-1">
          {(['all', 'pending', 'approved', 'rejected'] as const).map((tab) => (
            <Tabs.Tab
              key={tab}
              value={tab}
              className="flex-1 sm:flex-initial min-h-[44px] px-2.5 sm:px-3 rounded-lg text-[12px] sm:text-[12.5px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--surface)] data-[active]:text-[var(--ink)] data-[active]:shadow-xs whitespace-nowrap shrink-0"
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.Root>

      <label className="relative w-full lg:w-[260px]">
        <span className="sr-only">Search excuse requests</span>
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]">
          <Lineicons icon={Search1Stroke} size={14} />
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search student or course..."
          className="field-input pl-9 min-h-[44px] py-2 text-[13px]"
        />
      </label>
    </div>
  );
}

function EmptyRequestMatches({ onReset }: { onReset: () => void }) {
  return (
    <div className="py-8 text-center space-y-3">
      <p className="text-[14px] text-[var(--muted)]">
        No excuse requests match your current search or filter.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="button button-secondary min-h-[44px] px-4 py-2 text-[13px]"
      >
        Clear filters
      </button>
    </div>
  );
}

function RequestsListBody({
  paged,
  role,
  onReview,
  onReset,
}: {
  paged: ExcuseRequestItem[];
  role: AppRole;
  onReview: (id: string, status: 'approved' | 'rejected') => void;
  onReset: () => void;
}) {
  if (paged.length === 0) return <EmptyRequestMatches onReset={onReset} />;
  return (
    <div className="divide-y divide-[var(--line)]">
      {paged.map((item) => (
        <RequestRow key={item.id} item={item} role={role} onReview={onReview} />
      ))}
    </div>
  );
}

export function RequestsTable({
  requests,
  role,
  onReview,
}: {
  requests: ExcuseRequestItem[];
  role: AppRole;
  onReview: (id: string, status: 'approved' | 'rejected') => void;
}) {
  const [filter, setFilter] = useState<RequestFilter>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const visible = requests.filter((item) => {
    const matchesStatus = filter === 'all' || item.status === filter;
    const q = query.toLowerCase();
    const matchesText =
      item.studentName.toLowerCase().includes(q) ||
      item.courseCode.toLowerCase().includes(q) ||
      item.reason.toLowerCase().includes(q);
    return matchesStatus && matchesText;
  });
  const paged = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section className="app-card p-5 space-y-4">
      <RequestFilterToolbar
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
      />
      <RequestsListBody
        paged={paged}
        role={role}
        onReview={onReview}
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
