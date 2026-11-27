import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  Alarm1Stroke,
  CalendarDaysStroke,
  Trophy1Stroke,
} from '@lineiconshq/free-icons';
import { UserIdentityCell } from '@/components/ui/data-table/user-avatar';
import { StatusBadge } from '@/components/ui/status-badge';
import type {
  CalendarEventItem,
  StudentDirectoryItem,
} from '@/lib/mock/analytics-data';
import type { AppRole, ClassroomItem } from '@/lib/mock/app-data';

function TeacherAlertsBody({ items }: { items: StudentDirectoryItem[] }) {
  return (
    <div className="divide-y divide-[var(--line)]">
      {items.map((student) => (
        <div
          key={student.id}
          className="py-2.5 flex items-center justify-between gap-3"
        >
          <UserIdentityCell
            name={student.name}
            subtitle={`${student.studentCode} · ${student.missedStreak} consecutive misses`}
          />
          <span className="rounded-full bg-[var(--danger-subtle)] text-[var(--danger-ink)] px-2.5 py-1 text-[11.5px] font-heading font-semibold tabular-nums shrink-0">
            {student.attendanceRate.toFixed(1)}%
          </span>
        </div>
      ))}
    </div>
  );
}

function StudentNoticesBody({ courses }: { courses: ClassroomItem[] }) {
  if (courses.length === 0) {
    return (
      <p className="py-4 text-[13px] text-[var(--muted)]">
        All enrolled courses meet the 85% attendance target.
      </p>
    );
  }
  return (
    <div className="divide-y divide-[var(--line)]">
      {courses.map((course) => (
        <div
          key={course.id}
          className="py-2.5 flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <p className="text-[13.5px] font-heading font-semibold text-[var(--ink)] truncate">
              {course.code} · {course.name}
            </p>
            <p className="text-[12px] text-[var(--muted)]">
              Below 85% target threshold · submit excuse if covered
            </p>
          </div>
          <StatusBadge kind="late" />
        </div>
      ))}
    </div>
  );
}

export function AtRiskAlertsCard({
  role,
  directory,
  classes,
}: {
  role: AppRole;
  directory: StudentDirectoryItem[];
  classes: ClassroomItem[];
}) {
  const atRisk = directory.filter(
    (s) => s.attendanceRate < 80 || s.missedStreak >= 2,
  );
  const lowCourses = classes.filter((c) => c.attendanceRate < 85);

  return (
    <section className="app-card p-5 space-y-3.5">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--line)]">
        <h2 className="font-heading text-[15px] sm:text-[16px] font-semibold text-[var(--ink)] flex items-center gap-2 min-w-0">
          <Lineicons icon={Alarm1Stroke} size={16} className="shrink-0" />
          <span className="truncate">
            {role === 'teacher'
              ? 'At-Risk Student Alerts'
              : 'Attendance Notices'}
          </span>
        </h2>
        <Link
          href="/requests"
          className="text-[12px] font-heading font-semibold text-[var(--primary)] hover:underline shrink-0 whitespace-nowrap"
        >
          Requests
        </Link>
      </div>
      {role === 'teacher' ? (
        <TeacherAlertsBody items={atRisk} />
      ) : (
        <StudentNoticesBody courses={lowCourses} />
      )}
    </section>
  );
}

function TeacherLeadersBody({ leaders }: { leaders: StudentDirectoryItem[] }) {
  return (
    <div className="divide-y divide-[var(--line)]">
      {leaders.map((student) => (
        <div
          key={student.id}
          className="py-2.5 flex items-center justify-between gap-3"
        >
          <UserIdentityCell
            name={student.name}
            subtitle={`${student.studentCode} · ${student.lastSeen}`}
          />
          <span className="rounded-full bg-[var(--success-subtle)] text-[var(--success-ink)] px-2.5 py-1 text-[11.5px] font-heading font-semibold tabular-nums shrink-0">
            {student.attendanceRate.toFixed(1)}%
          </span>
        </div>
      ))}
    </div>
  );
}

function StudentAgendaBody({ events }: { events: CalendarEventItem[] }) {
  return (
    <div className="divide-y divide-[var(--line)]">
      {events.slice(0, 3).map((ev) => (
        <div
          key={ev.id}
          className="py-2.5 flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <p className="text-[13.5px] font-heading font-semibold text-[var(--ink)] truncate">
              {ev.courseCode} · {ev.courseName}
            </p>
            <p className="text-[12px] text-[var(--muted)] tabular-nums">
              {ev.date} · {ev.timeRange} · {ev.room}
            </p>
          </div>
          <StatusBadge kind={ev.kind === 'holiday' ? 'excused' : 'present'} />
        </div>
      ))}
    </div>
  );
}

export function ConsistencyOrAgendaCard({
  role,
  directory,
  events,
}: {
  role: AppRole;
  directory: StudentDirectoryItem[];
  events: CalendarEventItem[];
}) {
  const leaders = [...directory]
    .sort((a, b) => b.attendanceRate - a.attendanceRate)
    .slice(0, 3);

  return (
    <section className="app-card p-5 space-y-3.5">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--line)]">
        <h2 className="font-heading text-[15px] sm:text-[16px] font-semibold text-[var(--ink)] flex items-center gap-2 min-w-0">
          <Lineicons
            icon={role === 'teacher' ? Trophy1Stroke : CalendarDaysStroke}
            size={16}
            className="shrink-0"
          />
          <span className="truncate">
            {role === 'teacher' ? 'Highest Consistency' : 'Upcoming Timetable'}
          </span>
        </h2>
        <Link
          href={role === 'teacher' ? '/classes' : '/calendar'}
          className="text-[12px] font-heading font-semibold text-[var(--primary)] hover:underline shrink-0 whitespace-nowrap"
        >
          {role === 'teacher' ? 'Students' : 'Calendar'}
        </Link>
      </div>
      {role === 'teacher' ? (
        <TeacherLeadersBody leaders={leaders} />
      ) : (
        <StudentAgendaBody events={events} />
      )}
    </section>
  );
}
