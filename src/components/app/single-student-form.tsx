'use client';

import { useForm } from '@tanstack/react-form';
import { z } from 'zod';
import { FormFieldError } from '@/components/ui/field-error';
import { Input } from '@/components/ui/input';
import { addSingleStudentInput } from '@/lib/contracts/classes';
import { zodFormValidator } from '@/lib/forms/zod-validator';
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

interface SingleDraft {
  email: string;
  classIds: number[];
}

const singleSchema = z.object({
  email: z.string().trim().email('Enter a valid academic email address.'),
  classIds: z
    .array(z.number().int().positive())
    .min(1, 'Select at least one course.'),
});

function SingleEmailInput(props: {
  email: string;
  errors: unknown[];
  submitted: boolean;
  onChange: (val: string) => void;
}) {
  const { email, errors, submitted, onChange } = props;
  const lookup = useStudentEmailLookup(extractLookupEmails(email));
  return (
    <div className="space-y-1.5">
      <label className="block space-y-1.5">
        <span className="field-label">Student Academic Email</span>
        <Input
          type="email"
          value={email}
          onChange={(e) => onChange(e.target.value)}
          placeholder="student@attender.com"
        />
        <FormFieldError errors={errors} submitted={submitted} />
      </label>
      <StudentLookupPills items={lookup.results} checking={lookup.checking} />
    </div>
  );
}

function submitSingleStudent(
  classes: ClassroomItem[],
  value: SingleDraft,
  onEnroll: (entries: EnrollStudentPayload[]) => Promise<{ error?: string }>,
) {
  const codes = classes
    .filter((c) => value.classIds.includes(c.id))
    .map((c) => c.code);
  const parsed = addSingleStudentInput.parse({
    email: value.email,
    classIds: value.classIds,
    courseCodes: codes,
  });
  return onEnroll([
    {
      email: parsed.email,
      classIds: parsed.classIds,
      courseCodes: parsed.courseCodes ?? codes,
    },
  ]);
}

function SingleFormGroup(props: {
  values: SingleDraft;
  errors: Record<string, unknown[]>;
  submitted: boolean;
  classes: ClassroomItem[];
  lockedClass?: ClassroomItem;
  onPatch: <K extends keyof SingleDraft>(k: K, v: SingleDraft[K]) => void;
}) {
  const { values, errors, submitted, classes, lockedClass, onPatch } = props;
  return (
    <>
      <SingleEmailInput
        email={values.email}
        errors={errors.email ?? []}
        submitted={submitted}
        onChange={(v) => onPatch('email', v)}
      />
      <CourseTargetPills
        classes={classes}
        selectedIds={values.classIds}
        lockedClass={lockedClass}
        onToggle={(id) =>
          onPatch('classIds', toggleCourseSelection(values.classIds, id))
        }
      />
      <FormFieldError errors={errors.classIds ?? []} submitted={submitted} />
    </>
  );
}

export function SingleStudentTanStackForm(props: {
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
    defaultValues: { email: '', classIds: defaultIds },
    validators: { onSubmit: zodFormValidator<SingleDraft>(singleSchema) },
    onSubmit: async ({ value }) => {
      await submitSingleStudent(classes, value, onEnroll);
    },
  });

  return (
    <form
      id="single-student-form"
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
            email: s.fieldMeta.email?.errors ?? [],
            classIds: s.fieldMeta.classIds?.errors ?? [],
          },
          submitted: s.submissionAttempts > 0,
        })}
      >
        {({ values, errors, submitted }) => (
          <SingleFormGroup
            values={values}
            errors={errors}
            submitted={submitted}
            classes={classes}
            lockedClass={lockedClass}
            onPatch={(k, v) => form.setFieldValue(k, v as never)}
          />
        )}
      </form.Subscribe>
    </form>
  );
}
