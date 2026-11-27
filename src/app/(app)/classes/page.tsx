'use client';

import { useAppPreview } from '@/components/app/app-preview-context';
import { FiveStateFrame } from '@/components/app/five-state-frame';
import { ClassesSkeleton } from '@/components/app/workspace-skeletons';
import { StudentClassesView } from '@/features/student-classes/components/student-classes-view';
import { TeacherClassesView } from '@/features/teacher-classes/components/teacher-classes-view';

export default function ClassesPage() {
  const { role, viewState, setViewState } = useAppPreview();

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-[24px] font-bold tracking-tight text-[var(--ink)] sm:text-[30px]">
          {role === 'teacher' ? 'Classes & Schedules' : 'Enrolled Courses'}
        </h1>
        <p className="mt-1 text-[14px] text-[var(--muted)]">
          {role === 'teacher'
            ? 'Manage course schedules, room assignments, and enrolled students.'
            : 'Track personal attendance thresholds, view your whole-week schedule, and open check-in.'}
        </p>
      </div>

      <FiveStateFrame
        state={viewState}
        onReset={() => setViewState('success')}
        skeleton={<ClassesSkeleton role={role} />}
        emptyTitle="No courses available"
        emptyBody="Use Add Class or enroll via invite code to see course rosters."
      >
        {role === 'teacher' ? <TeacherClassesView /> : <StudentClassesView />}
      </FiveStateFrame>
    </div>
  );
}
