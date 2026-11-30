'use client';

import { FormFieldError } from '@/components/ui/field-error';
import { Input } from '@/components/ui/input';
import { parseBulkEmailTokens } from '@/lib/mock/directory-helpers';
import {
  extractLookupEmails,
  StudentLookupPills,
  useStudentEmailLookup,
} from './student-email-lookup';

export type CourseStudentMode = 'none' | 'single' | 'bulk';

const MODES: Array<{ id: CourseStudentMode; label: string }> = [
  { id: 'none', label: 'Skip for now' },
  { id: 'single', label: 'Add 1 student' },
  { id: 'bulk', label: 'Bulk email list' },
];

export interface OptionalStudentValues {
  studentMode: CourseStudentMode;
  studentEmail: string;
  bulkEmailsText: string;
}

export interface OptionalStudentErrors {
  studentEmail: unknown[];
  bulkEmailsText: unknown[];
  submitted: boolean;
}

function SingleStudentInputs(props: {
  values: OptionalStudentValues;
  errors: OptionalStudentErrors;
  onPatch: (patch: Partial<OptionalStudentValues>) => void;
}) {
  const { values, errors, onPatch } = props;
  const lookup = useStudentEmailLookup(
    extractLookupEmails(values.studentEmail),
  );
  return (
    <div className="space-y-1.5">
      <label className="block space-y-1">
        <span className="field-label">Existing Student Email</span>
        <Input
          type="email"
          value={values.studentEmail}
          onChange={(e) => onPatch({ studentEmail: e.target.value })}
          placeholder="student@university.edu"
        />
        <FormFieldError
          errors={errors.studentEmail}
          submitted={errors.submitted}
        />
      </label>
      <StudentLookupPills items={lookup.results} checking={lookup.checking} />
    </div>
  );
}

function BulkStudentInput(props: {
  values: OptionalStudentValues;
  errors: OptionalStudentErrors;
  onPatch: (patch: Partial<OptionalStudentValues>) => void;
}) {
  const { values, errors, onPatch } = props;
  const parsedBulkCount = parseBulkEmailTokens(values.bulkEmailsText).length;
  const lookup = useStudentEmailLookup(
    extractLookupEmails(values.bulkEmailsText, true),
  );

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="field-label">
          Student Emails (separate with commas — searches after each comma)
        </span>
        <span className="text-[11.5px] font-medium text-[var(--primary)]">
          {parsedBulkCount} detected
        </span>
      </div>
      <textarea
        rows={3}
        value={values.bulkEmailsText}
        onChange={(e) => onPatch({ bulkEmailsText: e.target.value })}
        placeholder="student@attender.com, meron.s@university.edu, "
        className="field-input resize-y min-h-[74px]"
      />
      <FormFieldError
        errors={errors.bulkEmailsText}
        submitted={errors.submitted}
      />
      <StudentLookupPills items={lookup.results} checking={lookup.checking} />
    </div>
  );
}

export function CourseOptionalStudents(props: {
  values: OptionalStudentValues;
  errors: OptionalStudentErrors;
  onPatch: (patch: Partial<OptionalStudentValues>) => void;
}) {
  const { values, onPatch } = props;
  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--paper)]/50 p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[13px] font-semibold text-[var(--ink)]">
            Optional Student Roster
          </p>
          <p className="text-[12px] text-[var(--muted)]">
            Enroll existing student accounts by email or skip until later.
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-[var(--line)] bg-[var(--surface)] p-0.5">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onPatch({ studentMode: m.id })}
              className={`px-2.5 py-1.5 rounded-md text-[12px] font-medium transition-colors ${
                values.studentMode === m.id
                  ? 'bg-[var(--primary)] text-white'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
      {values.studentMode === 'single' ? (
        <SingleStudentInputs {...props} />
      ) : null}
      {values.studentMode === 'bulk' ? <BulkStudentInput {...props} /> : null}
    </div>
  );
}
