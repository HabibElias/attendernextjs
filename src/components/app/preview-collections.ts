'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import {
  createExcuseRequestAction,
  reviewExcuseRequestAction,
} from '@/actions/request-actions';
import { updateProfileAction } from '@/features/profile/actions/profile-actions';
import type {
  ClassroomItem,
  ExcuseCategory,
  ExcuseRequestItem,
  JoinRequestItem,
  WorkspaceBootstrap,
} from '@/lib/types/attender';
import {
  useClassMutations,
  type CreateClassInputPayload,
  type UpdateClassInputPayload,
} from './use-class-mutations';
import {
  toWorkspaceProfileView,
  type WorkspaceProfileView,
} from './workspace-mappers';

export type { CreateClassInputPayload, UpdateClassInputPayload };

export interface NewRequestInput {
  classId: number;
  sessionDate: string;
  category: ExcuseCategory;
  reason: string;
}

export type WorkspaceMutationOutcome<T = unknown> = {
  ok: boolean;
  data?: T;
  error?: string;
};

interface ProfileReqOverlay {
  ref: WorkspaceBootstrap;
  profile?: WorkspaceProfileView;
  requests?: ExcuseRequestItem[];
}

interface ReqCtx {
  initialData: WorkspaceBootstrap;
  profile: WorkspaceProfileView;
  patch: (
    updater: (b: ProfileReqOverlay) => Partial<ProfileReqOverlay>,
  ) => void;
  onActionError: (msg: string | null) => void;
}

function useProfileMutation({ profile, patch, onActionError }: ReqCtx) {
  const router = useRouter();
  return async function updateProfile(
    next: Partial<WorkspaceProfileView>,
  ): Promise<WorkspaceMutationOutcome> {
    onActionError(null);
    const res = await updateProfileAction({
      fullName: next.name ?? profile.name,
      email: next.email ?? profile.email,
      department: next.department ?? profile.department,
    });
    if (res.error || !res.data) {
      const msg = res.error?.message ?? 'Could not save profile.';
      toast.error(msg);
      return { ok: false, error: msg };
    }
    patch(() => ({
      profile: {
        ...toWorkspaceProfileView(res.data),
        photo: next.photo ?? profile.photo,
      },
    }));
    toast.success('Profile updated.');
    router.refresh();
    return { ok: true };
  };
}

function useExcuseMutations({ initialData, patch, onActionError }: ReqCtx) {
  const router = useRouter();

  async function submitExcuseRequest(
    input: NewRequestInput,
  ): Promise<WorkspaceMutationOutcome<ExcuseRequestItem>> {
    onActionError(null);
    const res = await createExcuseRequestAction(input);
    if (res.error || !res.data) {
      const msg = res.error?.message ?? 'Could not submit request.';
      toast.error(msg);
      return { ok: false, error: msg };
    }
    patch((b) => ({
      requests: [res.data, ...(b.requests ?? initialData.requests)],
    }));
    toast.success('Excuse request submitted.');
    router.refresh();
    return { ok: true, data: res.data };
  }

  async function reviewRequest(id: string, decision: 'approved' | 'rejected') {
    onActionError(null);
    const res = await reviewExcuseRequestAction({ requestId: id, decision });
    if (res.error || !res.data) {
      const msg = res.error?.message ?? 'Could not review request.';
      toast.error(msg);
      return onActionError(msg);
    }
    patch((b) => ({
      requests: (b.requests ?? initialData.requests).map((r) =>
        r.id === id ? res.data : r,
      ),
    }));
    toast.success(
      decision === 'approved' ? 'Excuse approved.' : 'Excuse declined.',
    );
    router.refresh();
  }

  return { submitExcuseRequest, reviewRequest };
}

export function usePreviewCollections(
  initialData: WorkspaceBootstrap,
  onActionError: (msg: string | null) => void,
) {
  const classState = useClassMutations(initialData, onActionError);
  const [overlay, setOverlay] = useState<ProfileReqOverlay | null>(null);
  const active = overlay?.ref === initialData ? overlay : null;
  const profile =
    active?.profile ?? toWorkspaceProfileView(initialData.profile);
  const requests = active?.requests ?? initialData.requests;

  function patch(
    updater: (base: ProfileReqOverlay) => Partial<ProfileReqOverlay>,
  ) {
    setOverlay((prev) => {
      const base: ProfileReqOverlay =
        prev?.ref === initialData ? prev : { ref: initialData };
      return { ...base, ...updater(base) };
    });
  }

  const ctx: ReqCtx = { initialData, profile, patch, onActionError };
  const updateProfile = useProfileMutation(ctx);
  const excuseMutations = useExcuseMutations(ctx);

  return {
    profile,
    classes: classState.classes,
    directory: classState.directory,
    joinRequests: classState.joinRequests,
    requests,
    calendarEvents: initialData.calendarEvents,
    weeklyTrend: initialData.weeklyTrend,
    addClass: classState.addClass as (
      item: CreateClassInputPayload,
    ) => Promise<WorkspaceMutationOutcome<ClassroomItem>>,
    updateClass: classState.updateClass as (
      item: UpdateClassInputPayload,
    ) => Promise<WorkspaceMutationOutcome<ClassroomItem>>,
    joinClass: classState.joinClass as (
      courseCode: string,
    ) => Promise<WorkspaceMutationOutcome<ClassroomItem>>,
    requestJoinClass: classState.requestJoinClass as (
      classId: number,
      note?: string,
    ) => Promise<WorkspaceMutationOutcome<JoinRequestItem>>,
    reviewJoinRequest: classState.reviewJoinRequest as (
      requestId: string,
      decision: 'approved' | 'rejected',
    ) => Promise<WorkspaceMutationOutcome<JoinRequestItem>>,
    enrollStudents: classState.enrollStudents,
    updateProfile,
    ...excuseMutations,
  };
}
