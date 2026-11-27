'use client';

import { useState, type ReactNode } from 'react';
import { useAppPreview } from '@/components/app/app-preview-context';
import { ExcuseRequestDialog } from '@/components/app/excuse-request-dialog';
import { FiveStateFrame } from '@/components/app/five-state-frame';
import { RequestsSkeleton } from '@/components/app/workflow-skeletons';
import {
  countExcuseCategory,
  RequestsSummaryGrid,
  UndoNoticeBanner,
} from '@/components/app/requests-summary';
import { RequestsTable } from '@/components/app/requests-table';
import { AttendanceDonut } from '@/components/ui/charts/attendance-donut';
import type { ExcuseRequestItem } from '@/lib/mock/analytics-data';

function RequestsPageHeader({
  role,
  action,
}: {
  role: 'teacher' | 'student';
  action: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="font-heading text-[24px] font-bold tracking-tight text-[var(--ink)] sm:text-[30px]">
          Excuse Requests
        </h1>
        <p className="mt-1 text-[14px] text-[var(--muted)]">
          {role === 'teacher'
            ? 'Approve or decline documented student absence notices cleanly.'
            : 'Submit excused absence documentation and track your personal requests.'}
        </p>
      </div>
      {action}
    </div>
  );
}

function RequestsContent({
  visibleRequests,
  role,
  undoItem,
  handlers,
}: {
  visibleRequests: ExcuseRequestItem[];
  role: 'teacher' | 'student';
  undoItem: { id: string; studentName: string } | null;
  handlers: {
    onReview: (id: string, decision: 'approved' | 'rejected') => void;
    onUndo: () => void;
    onDismiss: () => void;
  };
}) {
  return (
    <div className="space-y-5">
      {undoItem ? (
        <UndoNoticeBanner
          studentName={undoItem.studentName}
          onUndo={handlers.onUndo}
          onDismiss={handlers.onDismiss}
        />
      ) : null}
      <RequestsSummaryGrid requests={visibleRequests} />
      <div className="grid grid-cols-1 xl:grid-cols-[0.85fr_1.45fr] gap-4 items-start">
        <AttendanceDonut
          title="Absence Categories"
          centerValue={String(visibleRequests.length)}
          centerLabel="Requests"
          slices={countExcuseCategory(visibleRequests)}
        />
        <RequestsTable
          requests={visibleRequests}
          role={role}
          onReview={handlers.onReview}
        />
      </div>
    </div>
  );
}

export function RequestsView() {
  const {
    role,
    viewState,
    setViewState,
    classes,
    requests,
    reviewRequest,
    submitExcuseRequest,
  } = useAppPreview();
  const [undoItem, setUndoItem] = useState<{
    id: string;
    studentName: string;
  } | null>(null);

  const visibleRequests =
    role === 'student'
      ? requests.filter((r) => r.studentCode === 'STU-1042')
      : requests;

  return (
    <div className="flex-1 flex flex-col gap-6">
      <RequestsPageHeader
        role={role}
        action={
          role === 'student' ? (
            <ExcuseRequestDialog
              classes={classes}
              onSubmit={submitExcuseRequest}
            />
          ) : null
        }
      />

      <FiveStateFrame
        state={viewState}
        onReset={() => setViewState('success')}
        skeleton={<RequestsSkeleton />}
        emptyTitle="No excuse requests submitted"
        emptyBody="Student medical and academic excuse notices will appear here once submitted."
      >
        <RequestsContent
          visibleRequests={visibleRequests}
          role={role}
          undoItem={undoItem}
          handlers={{
            onReview: (id, decision) => {
              const target = requests.find((r) => r.id === id);
              reviewRequest(id, decision);
              if (target) setUndoItem({ id, studentName: target.studentName });
            },
            onUndo: () => {
              if (undoItem) reviewRequest(undoItem.id, 'pending');
              setUndoItem(null);
            },
            onDismiss: () => setUndoItem(null),
          }}
        />
      </FiveStateFrame>
    </div>
  );
}
