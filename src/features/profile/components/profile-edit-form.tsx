'use client';

import Image from 'next/image';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { CloudUploadStroke } from '@lineiconshq/free-icons';
import { toast } from 'sonner';
import { FormFieldError } from '@/components/ui/field-error';
import { Input } from '@/components/ui/input';

export interface ProfileDraft {
  name: string;
  email: string;
  department: string;
  photo: string;
}

function readPortraitFile(
  file: File | undefined,
  onPhoto: (next: string) => void,
) {
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    toast.error('Please choose a portrait image smaller than 2 MB.');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') onPhoto(reader.result);
  };
  reader.readAsDataURL(file);
}

export function ProfilePhotoControl({
  name,
  photo,
  defaultPhoto,
  onPhoto,
}: {
  name: string;
  photo: string;
  defaultPhoto: string;
  onPhoto: (next: string) => void;
}) {
  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3.5">
        <Image
          src={photo}
          alt={name || 'Profile preview'}
          width={56}
          height={56}
          unoptimized={photo.startsWith('data:')}
          className="w-14 h-14 rounded-xl object-cover object-top border border-[var(--line)] shrink-0"
        />
        <div>
          <p className="text-[13.5px] font-heading font-semibold text-[var(--ink)]">
            Profile Photo
          </p>
          <p className="text-[12px] text-[var(--muted)]">
            PNG, JPG, or WebP up to 2 MB
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label className="button button-secondary min-h-[44px] px-3.5 py-2 text-[12.5px] cursor-pointer">
          <Lineicons icon={CloudUploadStroke} size={15} />
          <span>Upload Photo</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="sr-only"
            onChange={(e) => readPortraitFile(e.target.files?.[0], onPhoto)}
          />
        </label>
        {photo !== defaultPhoto ? (
          <button
            type="button"
            onClick={() => onPhoto(defaultPhoto)}
            className="min-h-[44px] px-3 rounded-[var(--radius-sm)] text-[12.5px] font-heading font-semibold text-[var(--muted)] hover:text-[var(--ink)]"
          >
            Reset
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function ProfileEditFields(props: {
  draft: ProfileDraft;
  code: string;
  isTeacher: boolean;
  errors: Record<string, unknown[]>;
  submitted: boolean;
  onPatch: <K extends keyof ProfileDraft>(k: K, v: ProfileDraft[K]) => void;
}) {
  const { draft, code, isTeacher, errors, submitted, onPatch } = props;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      <label className="block space-y-1.5">
        <span className="field-label">Full Name</span>
        <Input
          value={draft.name}
          onChange={(e) => onPatch('name', e.target.value)}
        />
        <FormFieldError errors={errors.fullName ?? []} submitted={submitted} />
      </label>
      <label className="block space-y-1.5">
        <span className="field-label">Academic Email</span>
        <Input
          type="email"
          value={draft.email}
          onChange={(e) => onPatch('email', e.target.value)}
        />
        <FormFieldError errors={errors.email ?? []} submitted={submitted} />
      </label>
      <label className="block space-y-1.5">
        <span className="field-label">
          {isTeacher ? 'Department' : 'Academic Program'}
        </span>
        <Input
          value={draft.department}
          onChange={(e) => onPatch('department', e.target.value)}
        />
        <FormFieldError
          errors={errors.department ?? []}
          submitted={submitted}
        />
      </label>
      <label className="block space-y-1.5">
        <span className="field-label">Institutional ID (Locked)</span>
        <Input value={code} disabled readOnly />
      </label>
    </div>
  );
}

export function ProfileFormActions({
  submitting,
  onCancel,
}: {
  submitting: boolean;
  onCancel: () => void;
}) {
  return (
    <div className="flex flex-wrap justify-end gap-2.5 pt-2">
      <button
        type="button"
        onClick={onCancel}
        className="button button-secondary min-h-[44px] px-4 py-2 text-[13px]"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={submitting}
        className="button button-primary min-h-[44px] px-4 py-2 text-[13px]"
      >
        {submitting ? 'Saving…' : 'Save Changes'}
      </button>
    </div>
  );
}

export function ProfileFormInner(props: {
  role: 'teacher' | 'student';
  code: string;
  draft: ProfileDraft;
  errors: Record<string, unknown[]>;
  submitted: boolean;
  submitting: boolean;
  defaultPhoto: string;
  onPatch: (k: keyof ProfileDraft, v: string) => void;
  onCancel: () => void;
}) {
  const {
    role,
    code,
    draft,
    errors,
    submitted,
    submitting,
    defaultPhoto,
    onPatch,
    onCancel,
  } = props;
  return (
    <>
      <ProfilePhotoControl
        name={draft.name}
        photo={draft.photo}
        defaultPhoto={defaultPhoto}
        onPhoto={(p) => onPatch('photo', p)}
      />
      <ProfileEditFields
        draft={draft}
        code={code}
        isTeacher={role === 'teacher'}
        errors={errors}
        submitted={submitted}
        onPatch={onPatch}
      />
      <ProfileFormActions submitting={submitting} onCancel={onCancel} />
    </>
  );
}
