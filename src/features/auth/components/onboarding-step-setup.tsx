'use client';

import { toast } from 'sonner';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowLeftStroke, ArrowRightStroke } from '@lineiconshq/free-icons';
import { CourseDiscoverPicker } from '@/components/app/course-discover-picker';
import { CourseForm } from '@/components/app/course-form';
import type { CreateClassInputPayload } from '@/components/app/use-class-mutations';
import type { AppRole } from '@/lib/types/attender';

function StudentCourseStep(props: {
  selectedIds: number[];
  onToggleId: (id: number) => void;
  onContinue: () => void;
  onSkip: () => void;
  onBack: () => void;
}) {
  const { selectedIds, onToggleId, onContinue, onSkip, onBack } = props;
  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-heading font-bold text-[22px] sm:text-[26px] text-[var(--ink)] tracking-[-0.015em]">
          Request your courses
        </h2>
        <p className="text-[14px] text-[var(--muted)] mt-1">
          Search courses by code, title, or instructor so even shared course
          codes go to the right section.
        </p>
      </div>

      <CourseDiscoverPicker
        mode="multi-select"
        selectedIds={selectedIds}
        onToggleId={onToggleId}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-[13px] font-heading font-semibold text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <Lineicons icon={ArrowLeftStroke} size={15} />
          <span>Back</span>
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSkip}
            className="button button-secondary min-h-[44px] px-4 py-2 text-[13px]"
          >
            Skip for now
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="landing-btn-solid min-w-[170px]"
          >
            <span>
              {selectedIds.length > 0
                ? `Continue (${selectedIds.length} selected)`
                : 'Continue'}
            </span>
            <Lineicons icon={ArrowRightStroke} size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

function TeacherCourseStep({
  fullName,
  draftCourse,
  onSaveCourse,
  onSkipCourse,
  onBack,
}: {
  fullName: string;
  draftCourse: CreateClassInputPayload | null;
  onSaveCourse: (payload: CreateClassInputPayload) => void;
  onSkipCourse: () => void;
  onBack: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="font-heading font-bold text-[22px] sm:text-[26px] text-[var(--ink)] tracking-[-0.015em]">
            Create your first course
          </h2>
          <p className="text-[14px] text-[var(--muted)] mt-1">
            Set course code, instructor name, weekly class times, and optionally
            add students — or skip to start empty.
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 min-h-[38px] px-2 text-[13px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] shrink-0"
        >
          <Lineicons icon={ArrowLeftStroke} size={14} />
          <span>Back</span>
        </button>
      </div>
      <CourseForm
        mode="create"
        defaultInstructorName={draftCourse?.instructorName ?? fullName}
        submitLabel="Save Course & Continue"
        secondaryLabel="Skip for now"
        onSecondaryAction={onSkipCourse}
        onSubmitPayload={async (payload) => {
          onSaveCourse(payload);
          toast.success('Course staged for workspace launch.');
          return { ok: true };
        }}
      />
    </div>
  );
}

export function OnboardingStepSetup(props: {
  role: AppRole;
  fullName: string;
  draftCourse: CreateClassInputPayload | null;
  requestedClassIds: number[];
  actions: {
    onSaveCourse: (payload: CreateClassInputPayload) => void;
    onSkipCourse: () => void;
    onToggleRequestedClass: (id: number) => void;
    onContinueStudent: () => void;
    onSkipStudent: () => void;
    onBack: () => void;
  };
}) {
  const { role, fullName, draftCourse, requestedClassIds, actions } = props;
  if (role === 'student') {
    return (
      <StudentCourseStep
        selectedIds={requestedClassIds}
        onToggleId={actions.onToggleRequestedClass}
        onContinue={actions.onContinueStudent}
        onSkip={actions.onSkipStudent}
        onBack={actions.onBack}
      />
    );
  }
  return (
    <TeacherCourseStep
      fullName={fullName}
      draftCourse={draftCourse}
      onSaveCourse={actions.onSaveCourse}
      onSkipCourse={actions.onSkipCourse}
      onBack={actions.onBack}
    />
  );
}
