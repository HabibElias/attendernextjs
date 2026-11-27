import { Lineicons } from '@lineiconshq/react-lineicons';
import { CheckStroke, XmarkCircleStroke } from '@lineiconshq/free-icons';
import { UserIdentityCell } from '@/components/ui/data-table/user-avatar';
import { StatusBadge } from '@/components/ui/status-badge';
import type { ExcuseRequestItem } from '@/lib/mock/analytics-data';
import type { AppRole } from '@/lib/mock/app-data';

export function RequestRow({
  item,
  role,
  onReview,
}: {
  item: ExcuseRequestItem;
  role: AppRole;
  onReview: (id: string, status: 'approved' | 'rejected') => void;
}) {
  return (
    <div className="py-4 flex flex-col gap-2.5">
      <div className="flex items-start justify-between gap-2.5">
        <UserIdentityCell
          name={item.studentName}
          subtitle={`${item.studentCode} · ${item.courseCode} · ${item.sessionDate}`}
        />
        <StatusBadge kind={item.status} />
      </div>

      <p className="text-[13px] text-[var(--muted)] leading-snug">
        <span className="font-heading font-semibold text-[var(--ink)] capitalize">
          {item.category}
        </span>{' '}
        · {item.reason}
      </p>

      {role === 'teacher' && item.status === 'pending' ? (
        <div className="flex items-center justify-end gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => onReview(item.id, 'rejected')}
            aria-label={`Reject request from ${item.studentName}`}
            className="min-h-[44px] px-3 rounded-lg border border-[var(--danger)]/45 bg-[var(--surface)] text-[var(--danger-ink)] text-[12.5px] font-heading font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[var(--danger-subtle)] transition-colors"
          >
            <Lineicons icon={XmarkCircleStroke} size={14} />
            <span>Reject</span>
          </button>
          <button
            type="button"
            onClick={() => onReview(item.id, 'approved')}
            className="min-h-[44px] px-3.5 rounded-lg border border-[var(--success)]/50 bg-[var(--surface)] text-[var(--success-ink)] text-[12.5px] font-heading font-semibold inline-flex items-center gap-1.5 hover:bg-[var(--success-subtle)] transition-colors"
          >
            <Lineicons icon={CheckStroke} size={13} />
            <span>Approve</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
