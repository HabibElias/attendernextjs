'use client';

import { useState } from 'react';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { CheckCircle1Stroke } from '@lineiconshq/free-icons';
import { useAppPreview } from '@/components/app/app-preview-context';
import { EditProfileDialog } from './edit-profile-dialog';
import { ProfileDetailsGrid, ProfileHeroCard } from './profile-cards';

function ProfileSavedNotice() {
  return (
    <div
      role="status"
      className="rounded-xl bg-[var(--success-subtle)] text-[var(--success-ink)] px-4 py-3 flex items-center gap-2.5 text-[13.5px] font-medium"
    >
      <Lineicons icon={CheckCircle1Stroke} size={16} />
      <span>Profile changes saved cleanly.</span>
    </div>
  );
}

export function ProfileView() {
  const { role, profile, updateProfile, classes } = useAppPreview();
  const isTeacher = role === 'teacher';
  const roleLabel = isTeacher
    ? 'Instructor · Role Locked'
    : 'Student · Role Locked';
  const [savedNotice, setSavedNotice] = useState(false);

  return (
    <div className="space-y-5">
      <ProfileHeroCard
        profile={profile}
        roleLabel={roleLabel}
        editAction={
          <EditProfileDialog
            role={role}
            profile={profile}
            onSave={async (patch) => {
              const res = await updateProfile(patch);
              if (res.ok) setSavedNotice(true);
              return res;
            }}
          />
        }
      />

      {savedNotice ? <ProfileSavedNotice /> : null}

      <section className="app-card p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--line)]">
          <h3 className="font-heading text-[16px] font-semibold text-[var(--ink)]">
            Academic Account Details
          </h3>
          <span className="rounded-full bg-[var(--success-subtle)] text-[var(--success-ink)] px-2.5 py-0.5 text-[11px] font-heading font-semibold">
            Verified · Fall 2026
          </span>
        </div>
        <ProfileDetailsGrid
          profile={profile}
          isTeacher={isTeacher}
          courseCount={classes.length}
        />
      </section>
    </div>
  );
}
