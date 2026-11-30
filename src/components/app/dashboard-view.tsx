'use client';

import { useAppPreview } from '@/components/app/app-preview-context';
import {
  ActiveSessionHero,
  KpiGrid,
  RecentActivityCard,
} from '@/components/app/dashboard-cards';
import { AttendanceHealthCard } from '@/components/app/dashboard-health-card';
import {
  AtRiskAlertsCard,
  ConsistencyOrAgendaCard,
} from '@/components/app/dashboard-insights';
import { FiveStateFrame } from '@/components/app/five-state-frame';
import { DashboardSkeleton } from '@/components/app/workspace-skeletons';
import type { MetricSummaryProps } from '@/components/ui/charts/metric-summary-card';
import { StackedAttendanceBars } from '@/components/ui/charts/stacked-attendance-bars';
import type {
  ClassroomItem,
  ExcuseRequestItem,
  LiveSessionState,
  RosterAttendee,
  StudentDirectoryItem,
} from '@/lib/types/attender';

interface TeacherStatsInput {
  classes: ClassroomItem[];
  roster: RosterAttendee[];
  session: LiveSessionState;
  directory: StudentDirectoryItem[];
  requests: ExcuseRequestItem[];
}

function secondTeacherMetric(
  classes: ClassroomItem[],
  session: LiveSessionState,
): MetricSummaryProps {
  if (session.isActive) {
    return {
      label: 'Live Session Code',
      value: session.code,
      delta: 'Live',
      note: `${session.room} live window`,
      tone: 'primary',
    };
  }
  return {
    label: 'Active Courses',
    value: String(classes.length),
    delta: 'Ready',
    note: 'Assigned term sections',
    tone: 'primary',
  };
}

function buildTeacherStats({
  classes,
  roster,
  session,
  directory,
  requests,
}: TeacherStatsInput): MetricSummaryProps[] {
  const present = roster.filter((r) => r.status === 'present').length;
  const late = roster.filter((r) => r.status === 'late').length;
  const pending = requests.filter((r) => r.status === 'pending').length;
  const atRisk = directory.filter((s) => s.attendanceRate < 80).length;

  return [
    {
      label: 'Present Today',
      value: String(present + late),
      delta: session.isActive ? 'Checked in' : 'No live window',
      note: `${present} on-time · ${late} late`,
      tone: 'success',
    },
    secondTeacherMetric(classes, session),
    {
      label: 'Pending Excuses',
      value: String(pending),
      delta: 'Review',
      note: 'Awaiting your review',
      tone: pending > 0 ? 'warning' : 'default',
    },
    {
      label: 'At-Risk Alerts',
      value: String(atRisk),
      delta: '< 80%',
      note: 'Below target attendance',
      tone: 'default',
    },
  ];
}

function buildStudentStats(
  classes: ClassroomItem[],
  receiptCount: number,
  requests: ExcuseRequestItem[],
): MetricSummaryProps[] {
  const attended = classes.reduce((sum, c) => sum + c.attendedCount, 0);
  const total = classes.reduce((sum, c) => sum + c.totalSessions, 0);
  const standing = total > 0 ? ((attended / total) * 100).toFixed(1) : '100.0';
  const ownPending = requests.filter((r) => r.status === 'pending').length;

  return [
    {
      label: 'Term Standing',
      value: `${standing}%`,
      delta: total > 0 ? 'Live' : 'New',
      note: `${attended} of ${total} attended`,
      tone: 'success',
    },
    {
      label: 'Courses',
      value: String(classes.length),
      delta: 'Active',
      note: 'Spring term enrolled',
      tone: 'primary',
    },
    {
      label: 'Receipts',
      value: String(receiptCount),
      delta: 'Verified',
      note: 'Timestamped scans',
    },
    {
      label: 'My Requests',
      value: String(ownPending),
      delta: 'Pending',
      note: 'Excuse review queue',
    },
  ];
}

function DashboardSections({ stats }: { stats: MetricSummaryProps[] }) {
  const {
    role,
    classes,
    session,
    roster,
    receipts,
    directory,
    calendarEvents,
    weeklyTrend,
  } = useAppPreview();

  return (
    <div className="space-y-5">
      {session.isActive ? (
        <ActiveSessionHero role={role} session={session} />
      ) : null}
      <KpiGrid stats={stats} />
      <div className="grid grid-cols-1 xl:grid-cols-[1.35fr_1fr] gap-4">
        <StackedAttendanceBars data={weeklyTrend} />
        <AttendanceHealthCard role={role} classes={classes} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <AtRiskAlertsCard role={role} directory={directory} classes={classes} />
        <ConsistencyOrAgendaCard
          role={role}
          directory={directory}
          events={calendarEvents}
        />
      </div>
      {role === 'student' || session.isActive ? (
        <RecentActivityCard role={role} roster={roster} receipts={receipts} />
      ) : null}
    </div>
  );
}

export function DashboardView() {
  const {
    role,
    viewState,
    setViewState,
    classes,
    session,
    roster,
    receipts,
    directory,
    requests,
  } = useAppPreview();

  const stats =
    role === 'teacher'
      ? buildTeacherStats({ classes, roster, session, directory, requests })
      : buildStudentStats(classes, receipts.length, requests);

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-[24px] font-bold tracking-tight text-[var(--ink)] sm:text-[30px]">
          {role === 'teacher' ? 'Instructor Dashboard' : 'Student Dashboard'}
        </h1>
        <p className="mt-1 text-[14px] text-[var(--muted)]">
          {role === 'teacher'
            ? 'Open live check-in windows, audit attendance trends, and review excuse requests.'
            : 'Check into active courses, monitor attendance health, and manage excuse requests.'}
        </p>
      </div>

      <FiveStateFrame
        state={viewState}
        onReset={() => setViewState('success')}
        skeleton={<DashboardSkeleton />}
        emptyTitle="No courses scheduled today"
        emptyBody="Add a class or enroll in a course to track attendance metrics."
      >
        <DashboardSections stats={stats} />
      </FiveStateFrame>
    </div>
  );
}
