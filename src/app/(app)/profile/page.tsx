'use client';

import { useAppPreview } from '@/components/app/app-preview-context';
import { FiveStateFrame } from '@/components/app/five-state-frame';
import { ProfileSkeleton } from '@/components/app/profile-skeleton';
import { ProfileView } from '@/features/profile/components/profile-view';

export default function ProfilePage() {
  const { viewState, setViewState } = useAppPreview();

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-[24px] font-bold tracking-tight text-[var(--ink)] sm:text-[30px]">
          Account Profile
        </h1>
        <p className="mt-1 text-[14px] text-[var(--muted)]">
          Manage your academic identity, classroom security settings, and
          display preferences.
        </p>
      </div>

      <FiveStateFrame
        state={viewState}
        onReset={() => setViewState('success')}
        skeleton={<ProfileSkeleton />}
        emptyTitle="Profile incomplete"
        emptyBody="Complete onboarding to bind your university email and role."
      >
        <ProfileView />
      </FiveStateFrame>
    </div>
  );
}
