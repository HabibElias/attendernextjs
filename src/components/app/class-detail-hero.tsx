'use client';

import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  ArrowLeftStroke,
  Bolt2Stroke,
  CalendarDaysStroke,
  Camera1Stroke,
} from '@lineiconshq/free-icons';
import { StatusBadge } from '@/components/ui/status-badge';
import type { AppRole, ClassroomItem } from '@/lib/types/attender';
import { AddStudentsDialog } from './add-students-dialog';
import { EditClassDialog } from './edit-class-dialog';

function CourseHeroFooter({
  course,
  role,
  onStartSession,
}: {
  course: ClassroomItem;
  role: AppRole;
  onStartSession: () => void;
}) {
  return (
    <div className="mt-auto pt-3 border-t border-[var(--line)] flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2">
      <Link
        href="/classes"
        className="inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-[44px] px-3 py-2 rounded-[var(--radius-sm)] text-[13px] font-heading font-semibold text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--paper)] transition-colors w-full sm:w-auto"
      >
        <Lineicons icon={ArrowLeftStroke} size={14} />
        <span>Back to Classes</span>
      </Link>
      {role === 'teacher' ? (
        <div className="flex flex-wrap items-center gap-2 justify-end">
          <EditClassDialog compact course={course} />
          <AddStudentsDialog lockedClass={course} />
          <button
            type="button"
            onClick={onStartSession}
            className="button button-secondary min-h-[44px] px-4 py-2 text-[13.5px] whitespace-nowrap"
          >
            <Lineicons icon={Bolt2Stroke} size={15} />
            <span>Start Session</span>
          </button>
        </div>
      ) : (
        <Link
          href="/scan"
          className="button button-primary min-h-[44px] px-4 py-2 text-[13.5px] w-full sm:w-auto whitespace-nowrap"
        >
          <Lineicons icon={Camera1Stroke} size={15} />
          <span>Open QR Check-In</span>
        </Link>
      )}
    </div>
  );
}

export function CourseHeroCard({
  course,
  role,
  isLive,
  onStartSession,
}: {
  course: ClassroomItem;
  role: AppRole;
  isLive: boolean;
  onStartSession: () => void;
}) {
  const onTrack = course.attendanceRate >= 85;
  const scheduleLine = course.schedules
    .map((slot) => `${slot.day.slice(0, 3)} ${slot.start}–${slot.end}`)
    .join(' · ');

  return (
    <section
      className={`app-card p-5 sm:p-6 flex flex-col gap-3.5 ${
        isLive ? 'border-[var(--primary)]/40' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-block rounded-md border border-[var(--line)] bg-[var(--paper)] text-[var(--primary)] px-2 py-0.5 text-[11.5px] font-heading font-semibold">
          {course.code}
        </span>
        {role === 'teacher' ? (
          <span className="rounded-full bg-[var(--success-subtle)] text-[var(--success-ink)] px-2.5 py-0.5 text-[11px] font-heading font-semibold shrink-0">
            {isLive ? 'Live Window' : 'Active'}
          </span>
        ) : (
          <StatusBadge kind={onTrack ? 'present' : 'late'} />
        )}
      </div>

      <h1 className="font-heading text-[24px] sm:text-[28px] font-bold tracking-tight text-[var(--ink)] leading-snug">
        {course.name}
      </h1>

      <div className="space-y-1 text-[13.5px] text-[var(--muted)]">
        <p>
          {course.instructor || 'Instructor'} · {course.room} ·{' '}
          <span className="font-medium text-[var(--ink)] tabular-nums">
            {course.enrolledCount} students
          </span>
        </p>
        <p className="flex items-center gap-1.5 tabular-nums">
          <Lineicons icon={CalendarDaysStroke} size={14} />
          <span>{scheduleLine || 'Schedule TBA'}</span>
        </p>
      </div>

      <CourseHeroFooter
        course={course}
        role={role}
        onStartSession={onStartSession}
      />
    </section>
  );
}
