'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Tabs } from '@base-ui/react/tabs';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { Camera1Stroke } from '@lineiconshq/free-icons';
import { useAppPreview } from '@/components/app/app-preview-context';
import { JoinRequestsPanel } from '@/components/app/join-requests-panel';
import { SegmentedProgressTrack } from '@/components/ui/charts/segmented-progress-track';
import { StatusBadge } from '@/components/ui/status-badge';
import type { ClassroomItem } from '@/lib/types/attender';
import { JoinClassDialog } from './join-class-dialog';
import { StudentWeeklySchedule } from './student-weekly-schedule';

type StudentClassesTab = 'courses' | 'schedule';
type CourseFilter = 'all' | 'on-track' | 'watchlist';

function CourseProgressCard({ course }: { course: ClassroomItem }) {
  const onTrack = course.attendanceRate >= 85;
  return (
    <div
      className={`app-card p-5 flex flex-col gap-3 h-full ${
        onTrack ? '' : 'border-[var(--warning)]/50'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-block rounded-md border border-[var(--line)] bg-[var(--paper)] text-[var(--primary)] px-2 py-0.5 text-[11.5px] font-heading font-semibold">
          {course.code}
        </span>
        <StatusBadge kind={onTrack ? 'present' : 'late'} />
      </div>

      <h2 className="font-heading text-[17px] font-semibold text-[var(--ink)] leading-snug">
        {course.name}
      </h2>

      <p className="text-[13px] text-[var(--muted)] tabular-nums">
        {course.instructor} · {course.room} ·{' '}
        <span className="font-medium text-[var(--ink)]">
          {course.attendanceRate.toFixed(1)}%
        </span>{' '}
        ({course.attendedCount}/{course.totalSessions})
      </p>

      <SegmentedProgressTrack
        label="Term attendance standing"
        percent={course.attendanceRate}
        detail={`${course.attendedCount}/${course.totalSessions} sessions`}
      />

      <div className="mt-auto pt-3 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2">
        <Link
          href={`/classes/${course.id}`}
          className="inline-flex items-center min-h-[44px] px-3 py-2 rounded-[var(--radius-sm)] text-[13px] font-heading font-semibold text-[var(--primary)] hover:bg-[var(--primary-subtle)] transition-colors"
        >
          View Class
        </Link>
        <Link
          href="/scan"
          className="button button-primary min-h-[44px] px-3.5 py-2 text-[12.5px]"
        >
          <Lineicons icon={Camera1Stroke} size={14} />
          <span>Scan QR</span>
        </Link>
      </div>
    </div>
  );
}

function EmptyCoursesNotice({ onReset }: { onReset: () => void }) {
  return (
    <div className="app-card p-8 text-center space-y-3">
      <p className="text-[14px] text-[var(--muted)]">
        No enrolled courses match this standing filter.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="button button-secondary min-h-[44px] px-4 py-2 text-[13px]"
      >
        Show all courses
      </button>
    </div>
  );
}

function EnrolledCoursesPanel({
  classes,
  filter,
  onFilter,
}: {
  classes: ClassroomItem[];
  filter: CourseFilter;
  onFilter: (next: CourseFilter) => void;
}) {
  const visible = classes.filter((item) => {
    if (filter === 'on-track') return item.attendanceRate >= 85;
    if (filter === 'watchlist') return item.attendanceRate < 85;
    return true;
  });

  return (
    <div className="space-y-4">
      <Tabs.Root
        value={filter}
        onValueChange={(v) => onFilter(v as CourseFilter)}
      >
        <Tabs.List
          aria-label="Course standing filter"
          className="flex sm:inline-flex w-full sm:w-auto items-center overflow-x-auto flex-nowrap rounded-xl border border-[var(--line)] bg-[var(--paper)] p-1 gap-1"
        >
          {[
            { id: 'all', label: `All (${classes.length})` },
            { id: 'on-track', label: 'On Track (>=85%)' },
            { id: 'watchlist', label: 'At Risk (<85%)' },
          ].map((tab) => (
            <Tabs.Tab
              key={tab.id}
              value={tab.id}
              className="flex-1 sm:flex-initial min-h-[44px] px-2 sm:px-3 rounded-lg text-[11.5px] sm:text-[12.5px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--surface)] data-[active]:text-[var(--ink)] data-[active]:shadow-xs transition-colors whitespace-nowrap shrink-0"
            >
              {tab.label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.Root>

      {visible.length === 0 ? (
        <EmptyCoursesNotice onReset={() => onFilter('all')} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visible.map((course) => (
            <CourseProgressCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

export function StudentClassesView() {
  const { classes, session, joinRequests, requestJoinClass } = useAppPreview();
  const [view, setView] = useState<StudentClassesTab>('courses');
  const [filter, setFilter] = useState<CourseFilter>('all');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs.Root
          value={view}
          onValueChange={(v) => setView(v as StudentClassesTab)}
        >
          <Tabs.List
            aria-label="Student classes view"
            className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 gap-1"
          >
            <Tabs.Tab
              value="courses"
              className="min-h-[44px] px-2.5 sm:px-3.5 rounded-lg text-[12px] sm:text-[13px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--primary)] data-[active]:text-white transition-colors whitespace-nowrap"
            >
              My Courses ({classes.length})
            </Tabs.Tab>
            <Tabs.Tab
              value="schedule"
              className="min-h-[44px] px-2.5 sm:px-3.5 rounded-lg text-[12px] sm:text-[13px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--primary)] data-[active]:text-white transition-colors whitespace-nowrap"
            >
              Weekly Schedule
            </Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
        <JoinClassDialog onRequestJoin={requestJoinClass} />
      </div>

      {joinRequests.length > 0 ? (
        <JoinRequestsPanel requests={joinRequests} role="student" />
      ) : null}

      {view === 'schedule' ? (
        <StudentWeeklySchedule classes={classes} session={session} />
      ) : (
        <EnrolledCoursesPanel
          classes={classes}
          filter={filter}
          onFilter={setFilter}
        />
      )}
    </div>
  );
}
