'use client';

import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowLeftStroke, ArrowRightStroke } from '@lineiconshq/free-icons';
import type { AppRole } from '@/lib/mock/app-data';
import {
  STUDENT_STARTER_PRESETS,
  TEACHER_STARTER_PRESETS,
} from '@/lib/mock/onboarding-options';
import {
  PresetPills,
  StudentSetupFields,
  TeacherSetupFields,
  type QuickSetupValues,
} from './onboarding-setup-fields';

export type { QuickSetupValues };

interface SetupProps {
  role: AppRole;
  values: QuickSetupValues;
  onChange: (patch: Partial<QuickSetupValues>) => void;
  onNext: () => void;
  onSkip: () => void;
  onBack: () => void;
}

function SetupActions({
  onNext,
  onSkip,
}: {
  onNext: () => void;
  onSkip: () => void;
}) {
  return (
    <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
      <button
        type="button"
        onClick={onNext}
        className="landing-btn-solid w-full sm:flex-1"
      >
        <span>Preview Starter Workspace</span>
        <Lineicons icon={ArrowRightStroke} size={16} />
      </button>
      <button
        type="button"
        onClick={onSkip}
        className="inline-flex items-center justify-center min-h-[44px] px-4 text-[13px] font-heading font-semibold text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
      >
        Skip for now
      </button>
    </div>
  );
}

export function OnboardingStepSetup({
  role,
  values,
  onChange,
  onNext,
  onSkip,
  onBack,
}: SetupProps) {
  const isTeacher = role === 'teacher';
  const presets = isTeacher ? TEACHER_STARTER_PRESETS : STUDENT_STARTER_PRESETS;

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 min-h-[44px] -ml-1.5 px-1.5 mb-2 text-[13px] font-heading font-semibold text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
      >
        <Lineicons icon={ArrowLeftStroke} size={14} />
        <span>Back to preferences</span>
      </button>

      <h1 className="font-heading font-bold text-[24px] sm:text-[30px] leading-[1.18] tracking-[-0.02em] text-[var(--ink)]">
        {isTeacher ? 'Add your first' : 'Join your first'}{' '}
        <span className="landing-accent-italic">
          {isTeacher ? 'classroom' : 'course'}
        </span>
      </h1>
      <p className="mt-2 mb-5 text-[14px] sm:text-[15px] text-[var(--muted)] leading-relaxed">
        {isTeacher
          ? 'Enter a course name and code so your dashboard launches with an active class.'
          : 'Pick a course or add your academic major so your weekly timetable starts ready.'}
      </p>

      <PresetPills
        presets={presets}
        activeCode={values.courseCode}
        onPick={(p) =>
          onChange({
            courseCode: p.code,
            courseName: p.name,
            courseRoom: p.room,
            department: values.department || p.department,
          })
        }
      />

      {isTeacher ? (
        <TeacherSetupFields values={values} onChange={onChange} />
      ) : (
        <StudentSetupFields values={values} onChange={onChange} />
      )}

      <SetupActions onNext={onNext} onSkip={onSkip} />
    </div>
  );
}
