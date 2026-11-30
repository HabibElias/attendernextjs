'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppPreview } from '@/components/app/app-preview-context';
import { CourseHeroCard } from '@/components/app/class-detail-hero';
import {
  CourseMetricGrid,
  StudentCourseStandingCard,
  TeacherCourseRosterCard,
} from '@/components/app/class-detail-panels';
import { FiveStateFrame } from '@/components/app/five-state-frame';
import { JoinRequestsPanel } from '@/components/app/join-requests-panel';
import { ClassDetailSkeleton } from '@/components/app/workspace-skeletons';
import type { ClassroomItem } from '@/lib/types/attender';

function MissingClassNotice() {
  return (
    <div className="flex-1 flex items-center justify-center py-6">
      <div className="app-card p-8 text-center space-y-3 w-full max-w-[520px]">
        <h1 className="font-heading text-[20px] font-semibold text-[var(--ink)]">
          Class not found
        </h1>
        <p className="text-[14px] text-[var(--muted)]">
          This course identifier does not match any active course in the
          workspace.
        </p>
        <div className="pt-2 flex justify-center">
          <Link
            href="/classes"
            className="button button-primary min-h-[44px] px-4 py-2 text-[13px]"
          >
            Back to Classes
          </Link>
        </div>
      </div>
    </div>
  );
}

function ClassDetailBody({ course }: { course: ClassroomItem }) {
  const router = useRouter();
  const {
    role,
    session,
    directory,
    receipts,
    requests,
    joinRequests,
    reviewJoinRequest,
    startSession,
  } = useAppPreview();

  const students = directory.filter((s) => s.courseCodes.includes(course.code));
  const courseReceipts = receipts.filter((r) => r.className === course.name);
  const courseRequests = requests.filter((r) => r.courseCode === course.code);
  const classJoinRequests = joinRequests.filter((r) => r.classId === course.id);

  return (
    <div className="space-y-5">
      <CourseHeroCard
        course={course}
        role={role}
        isLive={session.isActive && session.classId === course.id}
        onStartSession={async () => {
          const created = await startSession(course.id);
          if (created) router.push(`/sessions/${created.id}`);
        }}
      />
      <CourseMetricGrid
        course={course}
        role={role}
        courseRequests={courseRequests}
      />
      {role === 'teacher' && classJoinRequests.length > 0 ? (
        <JoinRequestsPanel
          requests={classJoinRequests}
          role="teacher"
          title={`Entry Requests for ${course.code}`}
          onReview={reviewJoinRequest}
        />
      ) : null}
      {role === 'teacher' ? (
        <TeacherCourseRosterCard course={course} students={students} />
      ) : (
        <StudentCourseStandingCard course={course} receipts={courseReceipts} />
      )}
    </div>
  );
}

export function ClassDetailView({ classId }: { classId: string }) {
  const { viewState, setViewState, classes } = useAppPreview();
  const course = classes.find((c) => String(c.id) === classId);
  if (!course) return <MissingClassNotice />;

  return (
    <FiveStateFrame
      state={viewState}
      onReset={() => setViewState('success')}
      skeleton={<ClassDetailSkeleton />}
      emptyTitle="Class details unavailable"
      emptyBody="Select an enrolled or assigned course from the classes directory."
    >
      <ClassDetailBody course={course} />
    </FiveStateFrame>
  );
}
