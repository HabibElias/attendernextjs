'use client';

import { useState, type FormEvent } from 'react';
import { useAppPreview } from '@/components/app/app-preview-context';
import {
  addSingleStudentInput,
  bulkStudentsInput,
} from '@/lib/contracts/classes';
import { parseBulkEmailTokens } from '@/lib/mock/directory-helpers';
import type {
  BulkStudentDraft,
  SingleStudentDraft,
} from './add-students-fields';

export type EntryTab = 'single' | 'bulk';

function toggleCourseCode(prev: string[], code: string): string[] {
  return prev.includes(code)
    ? prev.filter((item) => item !== code)
    : [...prev, code];
}

function formatFeedback(added: number, updated: number) {
  if (added > 0 && updated > 0) {
    return `Added ${added} new student${added > 1 ? 's' : ''} and updated ${updated} existing enrollment${updated > 1 ? 's' : ''}.`;
  }
  if (added > 0) {
    return `Added ${added} student${added > 1 ? 's' : ''} to the students list.`;
  }
  return `Updated course enrollments for ${updated} existing student${updated > 1 ? 's' : ''}.`;
}

function validateSingle(single: SingleStudentDraft) {
  const parsed = addSingleStudentInput.safeParse(single);
  if (!parsed.success) {
    return {
      ok: false as const,
      error: parsed.error.issues[0]?.message ?? 'Check student details.',
    };
  }
  return { ok: true as const, entries: [parsed.data] };
}

function validateBulk(bulk: BulkStudentDraft) {
  const parsed = bulkStudentsInput.safeParse({
    emails: parseBulkEmailTokens(bulk.rawEmails),
    courseCodes: bulk.courseCodes,
  });
  if (!parsed.success) {
    return {
      ok: false as const,
      error: parsed.error.issues[0]?.message ?? 'Check email addresses.',
    };
  }
  return {
    ok: true as const,
    entries: parsed.data.emails.map((email) => ({
      email,
      courseCodes: parsed.data.courseCodes,
    })),
  };
}

const makeSingleDraft = (codes: string[]): SingleStudentDraft => ({
  name: '',
  email: '',
  studentCode: '',
  courseCodes: codes,
});

const makeBulkDraft = (codes: string[]): BulkStudentDraft => ({
  rawEmails: '',
  courseCodes: codes,
});

export function useEnrollmentDrafts(onSuccess: (msg: string) => void) {
  const { classes, enrollStudents } = useAppPreview();
  const defaultCode = classes[0]?.code ? [classes[0].code] : [];
  const [tab, setTab] = useState<EntryTab>('single');
  const [error, setError] = useState<string | null>(null);
  const [single, setSingle] = useState(() => makeSingleDraft(defaultCode));
  const [bulk, setBulk] = useState(() => makeBulkDraft(defaultCode));

  function runSubmit(kind: EntryTab, e: FormEvent) {
    e.preventDefault();
    const res = kind === 'single' ? validateSingle(single) : validateBulk(bulk);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    const counts = enrollStudents(res.entries);
    onSuccess(formatFeedback(counts.addedCount, counts.updatedCount));
    if (kind === 'single') setSingle(makeSingleDraft(defaultCode));
    else setBulk(makeBulkDraft(defaultCode));
  }

  return {
    classes,
    tab,
    error,
    single,
    bulk,
    setError,
    setTab: (next: EntryTab) => {
      setTab(next);
      setError(null);
    },
    patchSingle: (p: Partial<SingleStudentDraft>) =>
      setSingle((prev) => ({ ...prev, ...p })),
    patchBulk: (p: Partial<BulkStudentDraft>) =>
      setBulk((prev) => ({ ...prev, ...p })),
    toggleSingle: (c: string) =>
      setSingle((prev) => ({
        ...prev,
        courseCodes: toggleCourseCode(prev.courseCodes, c),
      })),
    toggleBulk: (c: string) =>
      setBulk((prev) => ({
        ...prev,
        courseCodes: toggleCourseCode(prev.courseCodes, c),
      })),
    onSingleSubmit: (e: FormEvent) => runSubmit('single', e),
    onBulkSubmit: (e: FormEvent) => runSubmit('bulk', e),
  };
}
