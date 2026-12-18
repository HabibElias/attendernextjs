'use client';

import { useForm } from '@tanstack/react-form';
import { useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { PenToSquareStroke, XmarkCircleStroke } from '@lineiconshq/free-icons';
import type { WorkspaceMutationOutcome } from '@/components/app/preview-collections';
import {
  defaultAvatarForRole,
  type WorkspaceProfileView,
} from '@/components/app/workspace-mappers';
import { updateProfileInput } from '@/lib/contracts/profile';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import type { AppRole } from '@/lib/types/attender';
import { ProfileFormInner } from './profile-edit-form';
import { submitForm } from '@/lib/forms/submit-form';

interface ProfileFormValues {
  fullName: string;
  email: string;
  department: string;
  photo: string;
}

const profileValidator =
  zodFormValidator<Omit<ProfileFormValues, 'photo'>>(updateProfileInput);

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

function selectProfileView(s: {
  values: ProfileFormValues;
  fieldMeta: Record<string, { errors?: unknown[] } | undefined>;
  submissionAttempts: number;
  isSubmitting: boolean;
}) {
  return {
    values: s.values,
    errors: {
      fullName: s.fieldMeta.fullName?.errors ?? [],
      email: s.fieldMeta.email?.errors ?? [],
      department: s.fieldMeta.department?.errors ?? [],
    },
    submitted: s.submissionAttempts > 0,
    submitting: s.isSubmitting,
  };
}

function validateProfileSubmit({ value }: { value: ProfileFormValues }) {
  return profileValidator({
    value: {
      fullName: value.fullName,
      email: value.email,
      department: value.department,
    },
  });
}

function useProfileForm(
  profile: WorkspaceProfileView,
  onSave: (
    patch: Partial<WorkspaceProfileView>,
  ) => Promise<WorkspaceMutationOutcome>,
  onClose: () => void,
) {
  return useForm({
    defaultValues: {
      fullName: profile.name,
      email: profile.email,
      department: profile.department,
      photo: profile.photo,
    },
    validators: { onSubmit: validateProfileSubmit },
    onSubmit: async ({ value }) => {
      const res = await onSave({
        name: value.fullName.trim(),
        email: value.email.trim(),
        department: value.department.trim(),
        photo: value.photo,
      });
      if (res.ok) onClose();
    },
  });
}

function EditProfilePopup({
  role,
  profile,
  onSave,
  onClose,
}: {
  role: AppRole;
  profile: WorkspaceProfileView;
  onSave: (
    patch: Partial<WorkspaceProfileView>,
  ) => Promise<WorkspaceMutationOutcome>;
  onClose: () => void;
}) {
  const form = useProfileForm(profile, onSave, onClose);

  return (
    <Dialog.Popup className="fixed left-1/2 top-1/2 z-[100] w-[min(560px,calc(100vw-24px))] max-h-[90dvh] overflow-y-auto -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 shadow-2xl">
      <EditDialogHeader />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          void submitForm(form);
        }}
        className="pt-4 space-y-4"
      >
        <form.Subscribe selector={selectProfileView}>
          {({ values, errors, submitted, submitting }) => (
            <ProfileFormInner
              role={role}
              code={profile.code}
              draft={{
                name: values.fullName,
                email: values.email,
                department: values.department,
                photo: values.photo,
              }}
              errors={errors}
              submitted={submitted}
              submitting={submitting}
              defaultPhoto={defaultAvatarForRole(role)}
              onPatch={(k, v) =>
                form.setFieldValue(k === 'name' ? 'fullName' : k, v)
              }
              onCancel={onClose}
            />
          )}
        </form.Subscribe>
      </form>
    </Dialog.Popup>
  );
}

export function EditProfileDialog({
  role,
  profile,
  onSave,
}: {
  role: AppRole;
  profile: WorkspaceProfileView;
  onSave: (
    patch: Partial<WorkspaceProfileView>,
  ) => Promise<WorkspaceMutationOutcome>;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="flex-1 sm:flex-initial button button-primary min-h-[44px] px-4 py-2 text-[13px] whitespace-nowrap">
        <Lineicons icon={PenToSquareStroke} size={15} />
        <span>Edit Profile</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[95] bg-black/55 backdrop-blur-xs" />
        <EditProfilePopup
          key={open ? 'open' : 'closed'}
          role={role}
          profile={profile}
          onSave={onSave}
          onClose={() => setOpen(false)}
        />
      </Dialog.Portal>
    </Dialog.Root>
  );
}
