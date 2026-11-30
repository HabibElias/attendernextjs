'use client';

import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { requestJoinClassAction } from '@/features/student-classes/actions/student-class-actions';
import { reviewJoinRequestAction } from '@/features/teacher-classes/actions/class-actions';
import type {
  ClassroomItem,
  JoinRequestItem,
  WorkspaceBootstrap,
} from '@/lib/types/attender';

export interface JoinRequestOverlay {
  joinRequests?: JoinRequestItem[];
  classes?: ClassroomItem[];
}

function patchJoinRequestDecision(
  base: JoinRequestOverlay,
  initialData: WorkspaceBootstrap,
  updated: JoinRequestItem,
  decision: 'approved' | 'rejected',
): JoinRequestOverlay {
  const list = base.joinRequests ?? initialData.joinRequests;
  const classes = (base.classes ?? initialData.classes).map((c) =>
    decision === 'approved' && c.id === updated.classId
      ? { ...c, enrolledCount: c.enrolledCount + 1 }
      : c,
  );
  return {
    classes,
    joinRequests: list.map((r) => (r.id === updated.id ? updated : r)),
  };
}

export function useJoinRequestMutations(params: {
  initialData: WorkspaceBootstrap;
  patch: (updater: (b: JoinRequestOverlay) => JoinRequestOverlay) => void;
  onActionError: (msg: string | null) => void;
}) {
  const router = useRouter();
  const { initialData, patch, onActionError } = params;

  async function requestJoinClass(classId: number, note?: string) {
    onActionError(null);
    const res = await requestJoinClassAction({ classId, note });
    if (res.error || !res.data) {
      const msg = res.error?.message ?? 'Could not submit join request.';
      onActionError(msg);
      toast.error(msg);
      return { ok: false, error: msg };
    }
    const created = res.data;
    patch((b) => ({
      joinRequests: [
        created,
        ...(b.joinRequests ?? initialData.joinRequests).filter(
          (r) => r.id !== created.id,
        ),
      ],
    }));
    toast.success(`Requested entry to ${created.courseCode}.`);
    router.refresh();
    return { ok: true, data: created };
  }

  async function reviewJoinRequest(
    requestId: string,
    decision: 'approved' | 'rejected',
  ) {
    onActionError(null);
    const res = await reviewJoinRequestAction({ requestId, decision });
    if (res.error || !res.data) {
      const msg = res.error?.message ?? 'Could not review entry request.';
      onActionError(msg);
      toast.error(msg);
      return { ok: false, error: msg };
    }
    const updated = res.data;
    patch((b) => patchJoinRequestDecision(b, initialData, updated, decision));
    toast.success(
      decision === 'approved'
        ? `Approved ${updated.studentName} for ${updated.courseCode}.`
        : `Declined ${updated.studentName}'s request.`,
    );
    router.refresh();
    return { ok: true, data: updated };
  }

  return { requestJoinClass, reviewJoinRequest };
}
