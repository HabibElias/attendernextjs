'use client';

import { useState, type FormEvent } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { PenToSquareStroke, XmarkCircleStroke } from '@lineiconshq/free-icons';
import { updateProfileInput } from '@/lib/contracts/profile';
import type { AppRole } from '@/lib/mock/app-data';
import {
  DEFAULT_USER_PROFILES,
  type UserProfileState,
} from '@/lib/mock/role-store';
import { ProfileEditForm, type ProfileDraft } from './profile-edit-form';

function EditDialogHeader() {
  return (
    <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[var(--line)]">
      <div>
        <Dialog.Title className="font-heading text-[19px] font-semibold text-[var(--ink)]">
          Edit Profile
        </Dialog.Title>
        <p className="text-[13px] text-[var(--muted)] mt-0.5">
          Update your name, academic email, program, or portrait photo.
        </p>
      </div>
      <Dialog.Close
        aria-label="Close edit profile dialog"
        className="w-11 h-11 rounded-lg inline-flex items-center justify-center text-[var(--muted)] hover:bg-[var(--paper)] shrink-0"
      >
        <Lineicons icon={XmarkCircleStroke} size={18} />
      </Dialog.Close>
    </div>
  );
}

function draftFromProfile(profile: UserProfileState): ProfileDraft {
  return {
    name: profile.name,
    email: profile.email,
    department: profile.department,
    photo: profile.photo,
  };
}

function validateAndSaveProfile(
  draft: ProfileDraft,
  onSave: (patch: Partial<UserProfileState>) => void,
) {
  const parsed = updateProfileInput.safeParse({
    fullName: draft.name,
    email: draft.email,
    department: draft.department,
  });
  if (!parsed.success) {
    return parsed.error.issues[0]?.message ?? 'Check profile fields.';
  }
  onSave({
    name: parsed.data.fullName,
    email: parsed.data.email,
    department: parsed.data.department,
    photo: draft.photo,
  });
  return null;
}

export function EditProfileDialog({
  role,
  profile,
  onSave,
}: {
  role: AppRole;
  profile: UserProfileState;
  onSave: (patch: Partial<UserProfileState>) => void;
}) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [draft, setDraft] = useState<ProfileDraft>(() =>
    draftFromProfile(profile),
  );

  function handleOpenChange(next: boolean) {
    if (next) {
      setDraft(draftFromProfile(profile));
      setError(null);
    }
    setOpen(next);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const issue = validateAndSaveProfile(draft, onSave);
    if (issue) setError(issue);
    else setOpen(false);
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger className="flex-1 sm:flex-initial button button-primary min-h-[44px] px-4 py-2 text-[13px] whitespace-nowrap">
        <Lineicons icon={PenToSquareStroke} size={15} />
        <span>Edit Profile</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[95] bg-black/55 backdrop-blur-xs" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-[100] w-[min(560px,calc(100vw-24px))] max-h-[90dvh] overflow-y-auto -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 shadow-2xl">
          <EditDialogHeader />
          <div className="pt-4">
            <ProfileEditForm
              draft={draft}
              code={profile.code}
              isTeacher={role === 'teacher'}
              defaultPhoto={DEFAULT_USER_PROFILES[role].photo}
              error={error}
              onPatch={(p) => setDraft((prev) => ({ ...prev, ...p }))}
              onError={setError}
              onCancel={() => setOpen(false)}
              onSubmit={handleSubmit}
            />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
