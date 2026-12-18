'use client';

import { useForm } from '@tanstack/react-form';
import type { CreateClassInputPayload } from '@/components/app/use-class-mutations';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import type { ClassroomItem } from '@/lib/types/attender';
import {
  buildCourseDefaultDraft,
  courseFormDraftSchema,
  toCoursePayload,
  type CourseFormDraft,
} from './course-form-schema';
import {
  CourseBasicsFields,
  CourseFormFooter,
  CourseSchedulesSection,
} from './course-form-sections';
import { CourseOptionalStudents } from './course-optional-students';
import { submitForm } from '@/lib/forms/submit-form';

export interface CourseFormProps {
  mode: 'create' | 'edit';
  initialCourse?: ClassroomItem;
  defaultInstructorName?: string;
  submitLabel?: string;
  secondaryLabel?: string;
  onSecondaryAction?: () => void;
  onSubmitPayload: (
    payload: CreateClassInputPayload,
  ) => Promise<{ ok: boolean; error?: string }>;
}

function collectErrors(
  fieldMeta: Record<string, { errors?: unknown[] } | undefined>,
) {
  const out: Record<string, unknown[]> = {};
  for (const [key, meta] of Object.entries(fieldMeta)) {
    if (meta?.errors) out[key] = meta.errors;
  }
  return out;
}

function CourseFormBody(props: {
  values: CourseFormDraft;
  errors: Record<string, unknown[]>;
  submitted: boolean;
  allowStudents: boolean;
  onFieldChange: <K extends keyof CourseFormDraft>(
    k: K,
    v: CourseFormDraft[K],
  ) => void;
}) {
  const { values, errors, submitted, allowStudents, onFieldChange } = props;
  return (
    <>
      <CourseBasicsFields
        values={values}
        errors={errors}
        submitted={submitted}
        onFieldChange={onFieldChange}
      />
      <CourseSchedulesSection
        schedules={values.schedules}
        errors={errors}
        submitted={submitted}
        onChangeSchedules={(next) => onFieldChange('schedules', next)}
      />
      {allowStudents ? (
        <CourseOptionalStudents
          values={values}
          errors={{
            studentEmail: errors.studentEmail ?? [],
            bulkEmailsText: errors.bulkEmailsText ?? [],
            submitted,
          }}
          onPatch={(patch) => {
            for (const [k, v] of Object.entries(patch)) {
              onFieldChange(k as keyof CourseFormDraft, v as never);
            }
          }}
        />
      ) : null}
    </>
  );
}

function selectCourseView(s: {
  values: CourseFormDraft;
  fieldMeta: Record<string, { errors?: unknown[] } | undefined>;
  submissionAttempts: number;
  isSubmitting: boolean;
}) {
  return {
    values: s.values,
    errors: collectErrors(s.fieldMeta),
    submitted: s.submissionAttempts > 0,
    submitting: s.isSubmitting,
  };
}

export function CourseForm({
  mode,
  initialCourse,
  defaultInstructorName,
  submitLabel,
  secondaryLabel,
  onSecondaryAction,
  onSubmitPayload,
}: CourseFormProps) {
  const allowStudents = mode === 'create';
  const validator = zodFormValidator<CourseFormDraft>(courseFormDraftSchema);
  const form = useForm({
    defaultValues: buildCourseDefaultDraft({
      course: initialCourse,
      defaultInstructorName,
    }),
    validators: { onChange: validator, onSubmit: validator },
    onSubmit: ({ value }) =>
      onSubmitPayload(toCoursePayload(value, allowStudents)),
  });
  const btnLabel =
    submitLabel ?? (mode === 'edit' ? 'Save Changes' : 'Create Course');

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void submitForm(form);
      }}
      className="space-y-4"
    >
      <form.Subscribe selector={selectCourseView}>
        {({ values, errors, submitted, submitting }) => (
          <>
            <CourseFormBody
              values={values}
              errors={errors}
              submitted={submitted}
              allowStudents={allowStudents}
              onFieldChange={(k, v) => form.setFieldValue(k, v as never)}
            />
            <CourseFormFooter
              submitting={submitting}
              submitLabel={btnLabel}
              secondaryLabel={secondaryLabel}
              onSecondaryAction={onSecondaryAction}
            />
          </>
        )}
      </form.Subscribe>
    </form>
  );
}
