'use client';

import { RequestFormSelect } from '@/components/app/request-form-select';
import { FormFieldError } from '@/components/ui/field-error';
import { Input } from '@/components/ui/input';
import { excuseCategory } from '@/lib/contracts/requests';
import type { ClassroomItem, ExcuseCategory } from '@/lib/types/attender';
import type { NewRequestInput } from './preview-collections';

const CATEGORIES = excuseCategory.options.map((c) => ({
  value: c,
  label: c.charAt(0).toUpperCase() + c.slice(1),
}));

export function ExcuseFields(props: {
  classes: ClassroomItem[];
  values: NewRequestInput;
  errors: Record<string, unknown[]>;
  submitted: boolean;
  onPatch: <K extends keyof NewRequestInput>(
    k: K,
    v: NewRequestInput[K],
  ) => void;
}) {
  const { classes, values, errors, submitted, onPatch } = props;
  const courseOpts = classes.map((c) => ({
    value: String(c.id),
    label: `${c.code} · ${c.name}`,
  }));

  return (
    <>
      <RequestFormSelect
        label="Course"
        value={String(values.classId)}
        options={courseOpts}
        onChange={(v) => onPatch('classId', Number(v))}
      />
      <div className="grid grid-cols-2 gap-3">
        <label className="block space-y-1.5">
          <span className="field-label">Session Date</span>
          <Input
            type="date"
            value={values.sessionDate}
            onChange={(e) => onPatch('sessionDate', e.target.value)}
          />
          <FormFieldError
            errors={errors.sessionDate ?? []}
            submitted={submitted}
          />
        </label>
        <RequestFormSelect
          label="Category"
          value={values.category}
          options={CATEGORIES}
          onChange={(v) => onPatch('category', v as ExcuseCategory)}
        />
      </div>
      <label className="block space-y-1.5">
        <span className="field-label">Reason</span>
        <textarea
          rows={3}
          value={values.reason}
          onChange={(e) => onPatch('reason', e.target.value)}
          placeholder="Explain the medical or academic conflict..."
          className="field-input py-2.5 resize-none"
        />
        <FormFieldError errors={errors.reason ?? []} submitted={submitted} />
      </label>
    </>
  );
}
