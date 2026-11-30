import Link from 'next/link';
import { MetricSummaryCard } from '@/components/ui/charts/metric-summary-card';
import { SegmentedProgressTrack } from '@/components/ui/charts/segmented-progress-track';
import { UserIdentityCell } from '@/components/ui/data-table/user-avatar';
import { ChannelBadge, StatusBadge } from '@/components/ui/status-badge';
import type {
  ExcuseRequestItem,
  StudentDirectoryItem,
} from '@/lib/mock/analytics-data';
import type {
  AppRole,
  CheckInReceipt,
  ClassroomItem,
} from '@/lib/mock/app-data';

export function CourseMetricGrid({
  course,
  role,
  courseRequests,
}: {
  course: ClassroomItem;
  role: AppRole;
  courseRequests: ExcuseRequestItem[];
}) {
  const pending = courseRequests.filter((r) => r.status === 'pending').length;
  return (
    <section
      aria-label="Course metrics"
      className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
    >
      <MetricSummaryCard
        label="Attendance Rate"
        value={`${course.attendanceRate.toFixed(1)}%`}
        note={`${course.attendedCount} of ${course.totalSessions} sessions`}
        tone={course.attendanceRate >= 85 ? 'success' : 'warning'}
      />
      <MetricSummaryCard
        label={role === 'teacher' ? 'Enrolled Students' : 'Last Verified Scan'}
        value={role === 'teacher' ? String(course.enrolledCount) : course.room}
        note={
          role === 'teacher' ? `${course.room} capacity` : course.lastCheckIn
        }
        tone="primary"
      />
      <MetricSummaryCard
        label={role === 'teacher' ? 'Pending Excuses' : 'My Course Notices'}
        value={String(pending)}
        note="Excuse requests awaiting review"
      />
    </section>
  );
}

export function TeacherCourseRosterCard({
  course,
  students,
}: {
  course: ClassroomItem;
  students: StudentDirectoryItem[];
}) {
  return (
    <section className="app-card p-5 space-y-3.5">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--line)]">
        <h2 className="font-heading text-[16px] font-semibold text-[var(--ink)]">
          Enrolled Roster ({students.length})
        </h2>
        <Link
          href="/sessions"
          className="text-[12.5px] font-heading font-semibold text-[var(--primary)] hover:underline"
        >
          Open Live Roster
        </Link>
      </div>
      {students.length === 0 ? (
        <p className="py-4 text-[13px] text-[var(--muted)]">
          No students are enrolled in {course.code} yet. Use Add Students above
          to enroll them individually or in bulk.
        </p>
      ) : (
        <div className="divide-y divide-[var(--line)]">
          {students.map((student) => (
            <div
              key={student.id}
              className="py-3 flex flex-wrap items-center justify-between gap-3"
            >
              <UserIdentityCell
                name={student.name}
                subtitle={`${student.studentCode} · ${student.lastSeen}`}
              />
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-heading font-semibold tabular-nums ${
                  student.attendanceRate < 80
                    ? 'bg-[var(--danger-subtle)] text-[var(--danger-ink)]'
                    : 'bg-[var(--success-subtle)] text-[var(--success-ink)]'
                }`}
              >
                {student.attendanceRate.toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function StudentCourseStandingCard({
  course,
  receipts,
}: {
  course: ClassroomItem;
  receipts: CheckInReceipt[];
}) {
  return (
    <section className="app-card p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--line)]">
        <h2 className="font-heading text-[16px] font-semibold text-[var(--ink)]">
          My Course Attendance Log
        </h2>
        <Link
          href="/requests"
          className="text-[12.5px] font-heading font-semibold text-[var(--primary)] hover:underline"
        >
          Request Excuse
        </Link>
      </div>
      <SegmentedProgressTrack
        label="Term standing toward 85% threshold"
        percent={course.attendanceRate}
        detail={`${course.attendedCount}/${course.totalSessions} sessions`}
      />
      {receipts.length === 0 ? (
        <p className="py-2 text-[13px] text-[var(--muted)]">
          No check-in receipts recorded for {course.name} yet.
        </p>
      ) : (
        <div className="divide-y divide-[var(--line)]">
          {receipts.map((rec) => (
            <div
              key={rec.id}
              className="py-2.5 flex flex-wrap items-center justify-between gap-2"
            >
              <div className="text-[12.5px] text-[var(--muted)] tabular-nums">
                {rec.timestamp} · Code {rec.codeUsed}
              </div>
              <div className="flex items-center gap-1.5">
                <ChannelBadge channel={rec.channel} />
                <StatusBadge kind={rec.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
