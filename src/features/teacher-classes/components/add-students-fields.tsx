'use client';

import type { FormEvent } from 'react';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { CheckStroke } from '@lineiconshq/free-icons';
import { Input } from '@/components/ui/input';
import type { ClassroomItem } from '@/lib/mock/app-data';
import { parseBulkEmailTokens } from '@/lib/mock/directory-helpers';

export interface SingleStudentDraft {
  name: string;
  email: string;
  studentCode: string;
  courseCodes: string[];
}

export interface BulkStudentDraft {
  rawEmails: string;
  courseCodes: string[];
}

export function CourseEnrollPicker({
  classes,
  selectedCodes,
  onToggle,
}: {
  classes: ClassroomItem[];
  selectedCodes: string[];
  onToggle: (code: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <p className="field-label">Enroll in Courses</p>
      <div className="flex flex-wrap gap-2">
        {classes.map((cls) => {
          const active = selectedCodes.includes(cls.code);
          return (
            <button
              key={cls.id}
              type="button"
              onClick={() => onToggle(cls.code)}
              aria-pressed={active}
              className={`min-h-[44px] px-3 rounded-[var(--radius-sm)] border text-[12.5px] font-heading font-semibold inline-flex items-center gap-1.5 transition-colors ${
                active
                  ? 'border-[var(--primary)] bg-[var(--primary-subtle)] text-[var(--primary)]'
                  : 'border-[var(--line)] bg-[var(--paper)] text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {active ? <Lineicons icon={CheckStroke} size={12} /> : null}
              <span>{cls.code}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SingleStudentFields({
  classes,
  draft,
  onPatch,
  onToggleCourse,
  onSubmit,
}: {
  classes: ClassroomItem[];
  draft: SingleStudentDraft;
  onPatch: (patch: Partial<SingleStudentDraft>) => void;
  onToggleCourse: (code: string) => void;
  onSubmit: (e: FormEvent) => void;
}) {
  return (
    <form id="single-student-form" onSubmit={onSubmit} className="space-y-4">
      <label className="block space-y-1.5">
        <span className="field-label">Full Name</span>
        <Input
          value={draft.name}
          onChange={(e) => onPatch({ name: e.target.value })}
          placeholder="Meron Solomon"
          required
        />
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <label className="block space-y-1.5">
          <span className="field-label">Academic Email</span>
          <Input
            type="email"
            value={draft.email}
            onChange={(e) => onPatch({ email: e.target.value })}
            placeholder="meron.s@university.edu"
            required
          />
        </label>
        <label className="block space-y-1.5">
          <span className="field-label">Student ID (Optional)</span>
          <Input
            value={draft.studentCode}
            onChange={(e) => onPatch({ studentCode: e.target.value })}
            placeholder="STU-1060"
          />
        </label>
      </div>
      <CourseEnrollPicker
        classes={classes}
        selectedCodes={draft.courseCodes}
        onToggle={onToggleCourse}
      />
    </form>
  );
}

export function BulkEmailFields({
  classes,
  draft,
  onPatch,
  onToggleCourse,
  onSubmit,
}: {
  classes: ClassroomItem[];
  draft: BulkStudentDraft;
  onPatch: (patch: Partial<BulkStudentDraft>) => void;
  onToggleCourse: (code: string) => void;
  onSubmit: (e: FormEvent) => void;
}) {
  const count = parseBulkEmailTokens(draft.rawEmails).length;

  return (
    <form id="bulk-student-form" onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="bulk-emails-input" className="field-label">
            Student Emails
          </label>
          <span className="text-[11.5px] font-heading font-semibold text-[var(--primary)] tabular-nums">
            {count} {count === 1 ? 'email' : 'emails'} detected
          </span>
        </div>
        <textarea
          id="bulk-emails-input"
          rows={4}
          value={draft.rawEmails}
          onChange={(e) => onPatch({ rawEmails: e.target.value })}
          placeholder={
            'meron.s@university.edu, kaleb.t@university.edu\nliya.g@university.edu'
          }
          className="field-input py-2.5 min-h-[116px] resize-y text-[13.5px]"
          required
        />
        <p className="text-[12px] text-[var(--muted)]">
          Separate addresses with commas, spaces, or new lines. Existing
          students receive any newly selected course enrollments.
        </p>
      </div>
      <CourseEnrollPicker
        classes={classes}
        selectedCodes={draft.courseCodes}
        onToggle={onToggleCourse}
      />
    </form>
  );
}
