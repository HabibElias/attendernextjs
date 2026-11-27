import { Lineicons } from '@lineiconshq/react-lineicons';
import { ChevronLeftStroke, ChevronRightStroke } from '@lineiconshq/free-icons';

function getPageTokens(
  totalPages: number,
  safePage: number,
): (number | 'gap')[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: (number | 'gap')[] = [1];
  if (safePage > 3) pages.push('gap');
  const start = Math.max(2, safePage - 1);
  const end = Math.min(totalPages - 1, safePage + 1);
  for (let i = start; i <= end; i += 1) pages.push(i);
  if (safePage < totalPages - 2) pages.push('gap');
  pages.push(totalPages);
  return pages;
}

function PageNumbers({
  totalPages,
  safePage,
  onSelect,
}: {
  totalPages: number;
  safePage: number;
  onSelect: (num: number) => void;
}) {
  const tokens = getPageTokens(totalPages, safePage);
  return (
    <>
      {tokens.map((tok, idx) =>
        tok === 'gap' ? (
          <span
            key={`gap-${idx}`}
            className="px-1.5 text-[12px] text-[var(--muted)]"
          >
            ...
          </span>
        ) : (
          <button
            key={tok}
            type="button"
            onClick={() => onSelect(tok)}
            aria-current={tok === safePage ? 'page' : undefined}
            className={`min-w-[44px] h-11 px-2.5 rounded-[var(--radius-sm)] text-[12.5px] font-heading font-semibold tabular-nums border transition-colors ${
              tok === safePage
                ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--primary)]'
            }`}
          >
            {tok}
          </button>
        ),
      )}
    </>
  );
}

export function TablePagination({
  page,
  totalItems,
  pageSize,
  onPageChange,
}: {
  page: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (next: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const end = Math.min(totalItems, safePage * pageSize);

  return (
    <div className="pt-3.5 border-t border-[var(--line)] flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="text-[12.5px] text-[var(--muted)] tabular-nums">
        Showing {start}–{end} of {totalItems} results
      </p>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage <= 1}
          aria-label="Previous page"
          className="icon-button w-11 h-11"
        >
          <Lineicons icon={ChevronLeftStroke} size={14} />
        </button>
        <PageNumbers
          totalPages={totalPages}
          safePage={safePage}
          onSelect={onPageChange}
        />
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage >= totalPages}
          aria-label="Next page"
          className="icon-button w-11 h-11"
        >
          <Lineicons icon={ChevronRightStroke} size={14} />
        </button>
      </div>
    </div>
  );
}
