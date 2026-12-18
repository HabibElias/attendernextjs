'use client';

import { useForm } from '@tanstack/react-form';
import { z } from 'zod';
import { FormFieldError } from '@/components/ui/field-error';
import { zodFormValidator } from '@/lib/forms/zod-validator';
import { parseBulkEmailTokens } from '@/lib/mock/directory-helpers';
import type { ClassroomItem, EnrollStudentPayload } from '@/lib/types/attender';
import {
  CourseTargetPills,
  toggleCourseSelection,
} from './add-students-course-pills';
import {
  extractLookupEmails,
  StudentLookupPills,
  useStudentEmailLookup,
} from './student-email-lookup';
import { submitForm } from '@/lib/forms/submit-form';

interface BulkDraft {
  rawEmails: string;
  classIds: number[];
}

const bulkSchema = z.object({
  rawEmails: z.string().refine(
    (raw) => {
      const tokens = parseBulkEmailTokens(raw);
      return (
        tokens.length > 0 &&
        tokens.every((t) => z.string().email().safeParse(t).success)
      );
    },
    { message: 'Enter one or more valid email addresses.' },
  ),
  classIds: z
    .array(z.number().int().positive())
    .min(1, 'Select at least one course.'),
});

function BulkTextareaField(props: {
  rawEmails: string;
  errors: unknown[];
  submitted: boolean;
  onChange: (next: string) => void;
}) {
  const { rawEmails, errors, submitted, onChange } = props;
  const lookup = useStudentEmailLookup(extractLookupEmails(rawEmails, true));
  return (
    <div className="space-y-1.5">
      <label className="block space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="field-label">
            Student Emails (type comma to search)
          </span>
          <span className="text-[11.5px] font-medium text-[var(--primary)]">
            {parseBulkEmailTokens(rawEmails).length} emails
          </span>
        </div>
        <textarea
          rows={4}
          value={rawEmails}
          onChange={(e) => onChange(e.target.value)}
          placeholder="student@attender.com, meron.s@university.edu, "
          className="field-input resize-y min-h-[100px]"
        />
        <FormFieldError errors={errors} submitted={submitted} />
      </label>
      <StudentLookupPills items={lookup.results} checking={lookup.checking} />
    </div>
  );
}

function submitBulkStudents(
  classes: ClassroomItem[],
  value: BulkDraft,
  onEnroll: (entries: EnrollStudentPayload[]) => Promise<{ error?: string }>,
) {
  const codes = classes
    .filter((c) => value.classIds.includes(c.id))
    .map((c) => c.code);
  const tokens = parseBulkEmailTokens(value.rawEmails);
  return onEnroll(
    tokens.map((email) => ({
      email,
      classIds: value.classIds,
      courseCodes: codes,
    })),
  );
}

function BulkFieldsGroup(props: {
  values: BulkDraft;
  errors: { rawEmails: unknown[]; classIds: unknown[] };
  submitted: boolean;
  classes: ClassroomItem[];
  lockedClass?: ClassroomItem;
  onFieldChange: <K extends keyof BulkDraft>(k: K, v: BulkDraft[K]) => void;
}) {
  const { values, errors, submitted, classes, lockedClass, onFieldChange } =
    props;
  return (
    <>
      <BulkTextareaField
        rawEmails={values.rawEmails}
        errors={errors.rawEmails}
        submitted={submitted}
        onChange={(v) => onFieldChange('rawEmails', v)}
      />
      <CourseTargetPills
        classes={classes}
        selectedIds={values.classIds}
        lockedClass={lockedClass}
        onToggle={(id) =>
          onFieldChange('classIds', toggleCourseSelection(values.classIds, id))
        }
      />
      <FormFieldError errors={errors.classIds} submitted={submitted} />
    </>
  );
}

export function BulkStudentsTanStackForm(props: {
  classes: ClassroomItem[];
  lockedClass?: ClassroomItem;
  onEnroll: (entries: EnrollStudentPayload[]) => Promise<{ error?: string }>;
}) {
  const { classes, lockedClass, onEnroll } = props;
  const defaultIds = lockedClass
    ? [lockedClass.id]
    : classes[0]
      ? [classes[0].id]
      : [];

  const form = useForm({
    defaultValues: { rawEmails: '', classIds: defaultIds },
    validators: { onSubmit: zodFormValidator<BulkDraft>(bulkSchema) },
    onSubmit: async ({ value }) => {
      await submitBulkStudents(classes, value, onEnroll);
    },
  });

  return (
    <form
      id="bulk-student-form"
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void submitForm(form);
      }}
      className="space-y-3.5"
    >
      <form.Subscribe
        selector={(s) => ({
          values: s.values,
          errors: {
            rawEmails: s.fieldMeta.rawEmails?.errors ?? [],
            classIds: s.fieldMeta.classIds?.errors ?? [],
          },
          submitted: s.submissionAttempts > 0,
        })}
      >
        {({ values, errors, submitted }) => (
          <BulkFieldsGroup
            values={values}
            errors={errors}
            submitted={submitted}
            classes={classes}
            lockedClass={lockedClass}
            onFieldChange={(k, v) => form.setFieldValue(k, v as never)}
          />
        )}
      </form.Subscribe>
    </form>
  );
}
