import { TonePill } from '@/components/ui/tone-pill';
import { formatDateTime } from '@/lib/format-date';
import type { RoleRequest } from '@/lib/types/security';
import { ReviewControls } from './review-controls';

const TONE = {
  pending: 'warning',
  approved: 'success',
  rejected: 'danger',
} as const;

function ReviewFooter(props: { request: RoleRequest; conflicted: boolean }) {
  if (props.request.status !== 'pending') return null;
  if (props.conflicted) {
    return (
      <p className="mt-3 text-[12px] text-[var(--muted)]">
        Separation of duties: you requested this change or are its subject, so
        another administrator must review it.
      </p>
    );
  }
  return <ReviewControls requestId={props.request.id} />;
}

export function RoleRequestReview({
  request,
  self,
}: {
  request: RoleRequest;
  self: { id: string; email: string };
}) {
  const conflicted =
    request.requestedBy === self.email || request.targetUserId === self.id;
  return (
    <li className="rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 space-y-1">
          <p className="text-[14px] font-semibold text-[var(--ink)]">
            {request.targetName || request.targetEmail}:{' '}
            {request.fromRole || 'none'} → {request.toRole}
          </p>
          <p className="break-all text-[12px] text-[var(--muted)]">
            {request.targetEmail} · requested by{' '}
            {request.requestedBy || 'unknown'} ·{' '}
            {formatDateTime(request.createdAt)}
          </p>
          <p className="text-[13px] text-[var(--ink)]">“{request.reason}”</p>
          {request.reviewNote ? (
            <p className="text-[12px] text-[var(--muted)]">
              Review note: {request.reviewNote}
            </p>
          ) : null}
        </div>
        <TonePill tone={TONE[request.status]}>{request.status}</TonePill>
      </div>
      <ReviewFooter request={request} conflicted={conflicted} />
    </li>
  );
}
