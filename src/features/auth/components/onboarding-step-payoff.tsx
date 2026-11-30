'use client';

import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  ArrowLeftStroke,
  ArrowRightStroke,
  CheckCircle1Stroke,
} from '@lineiconshq/free-icons';
import type { CreateClassInputPayload } from '@/components/app/use-class-mutations';
import type { AppRole } from '@/lib/types/attender';

function StagedCourseCard({
  course,
  department,
}: {
  course: CreateClassInputPayload;
  department: string;
}) {
  const studentCount = course.initialStudent
    ? '1 initial student included'
    : course.bulkEmails?.length
      ? `${course.bulkEmails.length} student emails queued`
      : 'No initial students (enroll anytime)';

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 mb-6 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[var(--primary-subtle)] text-[var(--primary)]">
            {course.code || 'AUTO'}
          </span>
          <span className="inline-flex items-center gap-1 pill-badge badge-present text-[11px]">
            <Lineicons icon={CheckCircle1Stroke} size={11} />
            Ready to Create
          </span>
        </div>
        <span className="text-[12px] text-[var(--muted)]">{department}</span>
      </div>
      <div>
        <h3 className="font-heading text-[17px] font-semibold text-[var(--ink)]">
          {course.name}
        </h3>
        <p className="text-[13px] text-[var(--muted)] mt-0.5">
          Instructor: {course.instructorName || 'You'} · Room{' '}
          {course.room || 'TBA'}
        </p>
      </div>
      <div className="flex flex-wrap gap-2 text-[12px]">
        {course.schedules.map((s, idx) => (
          <span
            key={idx}
            className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 font-medium text-[var(--ink)]"
          >
            {s.day.slice(0, 3)} {s.start}–{s.end}
          </span>
        ))}
      </div>
      <p className="text-[12.5px] text-[var(--muted)] pt-2 border-t border-[var(--line)]">
        Roster: <strong className="text-[var(--ink)]">{studentCount}</strong>
      </p>
    </div>
  );
}

function TeacherPayoffCard({
  course,
  department,
}: {
  course: CreateClassInputPayload | null;
  department: string;
}) {
  if (course) {
    return <StagedCourseCard course={course} department={department} />;
  }
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 mb-6 space-y-2">
      <span className="pill-badge badge-present text-[11px]">
        Clean Instructor Workspace
      </span>
      <h3 className="font-heading text-[17px] font-semibold text-[var(--ink)]">
        Ready in {department || 'Your Department'}
      </h3>
      <p className="text-[13px] text-[var(--muted)]">
        You skipped initial course creation. Add courses and enroll students
        anytime from the Classes tab.
      </p>
    </div>
  );
}

function StudentPayoffCard({
  requestedCount,
  department,
}: {
  requestedCount: number;
  department: string;
}) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 mb-6 space-y-2.5">
      <span className="inline-flex items-center gap-1 pill-badge badge-present text-[11px]">
        <Lineicons icon={CheckCircle1Stroke} size={11} />
        Student Workspace Ready
      </span>
      <h3 className="font-heading text-[17px] font-semibold text-[var(--ink)]">
        {department || 'B.Sc. Student'}
      </h3>
      <p className="text-[13.5px] text-[var(--muted)] leading-relaxed">
        {requestedCount > 0
          ? `${requestedCount} course entry request${requestedCount > 1 ? 's' : ''} will be sent to the instructor${requestedCount > 1 ? 's' : ''} as soon as you enter.`
          : 'You can search instructor sections and submit course entry requests anytime from My Classes.'}
      </p>
    </div>
  );
}

export function OnboardingStepPayoff(props: {
  role: AppRole;
  department: string;
  draftCourse: CreateClassInputPayload | null;
  requestedCount: number;
  isPending: boolean;
  onBack: () => void;
  onComplete: () => void;
}) {
  const {
    role,
    department,
    draftCourse,
    requestedCount,
    isPending,
    onBack,
    onComplete,
  } = props;

  return (
    <div>
      <h2 className="font-heading font-bold text-[24px] sm:text-[28px] text-[var(--ink)] tracking-[-0.02em] mb-1.5">
        Ready to launch your workspace
      </h2>
      <p className="text-[14px] text-[var(--muted)] mb-5">
        Confirm your details below to enter your Attender dashboard.
      </p>

      {role === 'teacher' ? (
        <TeacherPayoffCard course={draftCourse} department={department} />
      ) : (
        <StudentPayoffCard
          requestedCount={requestedCount}
          department={department}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={isPending}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-[13px] font-heading font-semibold text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <Lineicons icon={ArrowLeftStroke} size={15} />
          <span>Edit setup</span>
        </button>

        <button
          type="button"
          onClick={onComplete}
          disabled={isPending}
          className="landing-btn-solid min-w-[200px] disabled:opacity-60"
        >
          <span>{isPending ? 'Opening workspace…' : 'Enter Workspace'}</span>
          <Lineicons icon={ArrowRightStroke} size={16} />
        </button>
      </div>
    </div>
  );
}
