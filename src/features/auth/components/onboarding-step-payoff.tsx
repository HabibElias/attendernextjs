'use client';

import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  ArrowLeftStroke,
  ArrowRightStroke,
  CalendarDaysStroke,
  CheckCircle1Stroke,
  MapPin5Stroke,
} from '@lineiconshq/free-icons';
import type {
  OnboardingGoal,
  WorkflowPreference,
} from '@/lib/contracts/profile';
import type { AppRole } from '@/lib/mock/app-data';
import {
  GOAL_CHOICES,
  PREFERENCE_CHOICES,
} from '@/lib/mock/onboarding-options';
import type { QuickSetupValues } from './onboarding-step-setup';

interface PayoffProps {
  role: AppRole;
  goal?: OnboardingGoal;
  preference?: WorkflowPreference;
  setup: QuickSetupValues;
  isPending: boolean;
  onBack: () => void;
  onComplete: () => void;
}

function PayoffMetaGrid({ room, badge }: { room: string; badge: string }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13px] text-[var(--muted)]">
      <div className="flex items-center gap-2 rounded-xl bg-[var(--surface)] px-3 py-2 border border-[var(--line)]">
        <Lineicons
          icon={MapPin5Stroke}
          size={14}
          className="text-[var(--primary)] shrink-0"
        />
        <span className="truncate">
          {room} · {badge}
        </span>
      </div>
      <div className="flex items-center gap-2 rounded-xl bg-[var(--surface)] px-3 py-2 border border-[var(--line)]">
        <Lineicons
          icon={CalendarDaysStroke}
          size={14}
          className="text-[var(--primary)] shrink-0"
        />
        <span className="truncate">Mon / Wed · 09:00 AM</span>
      </div>
    </div>
  );
}

function PayoffPreviewCard({
  role,
  goal,
  preference,
  setup,
}: Omit<PayoffProps, 'isPending' | 'onBack' | 'onComplete'>) {
  const isTeacher = role === 'teacher';
  const code = setup.courseCode.trim().toUpperCase() || 'CS 301';
  const name = setup.courseName.trim() || 'Software Engineering';
  const room = setup.courseRoom.trim() || 'Room 204';
  const prefItem =
    PREFERENCE_CHOICES[role].find((p) => p.value === preference) ??
    PREFERENCE_CHOICES[role][0];
  const goalItem =
    GOAL_CHOICES[role].find((g) => g.value === goal) ?? GOAL_CHOICES[role][0];

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-4 sm:p-5 mb-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-heading font-semibold bg-[var(--primary-subtle)] text-[var(--primary)] border border-[var(--primary)]/20">
              {code}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-heading font-semibold bg-[var(--success-subtle)] text-[var(--success-ink)]">
              <Lineicons icon={CheckCircle1Stroke} size={11} />
              Starter Ready
            </span>
          </div>
          <h2 className="font-heading font-semibold text-[17px] text-[var(--ink)]">
            {name}
          </h2>
        </div>
        <span className="text-[12px] font-heading font-semibold text-[var(--muted)] bg-[var(--surface)] px-2.5 py-1 rounded-lg border border-[var(--line)]">
          {isTeacher ? 'Instructor Mode' : 'Student Mode'}
        </span>
      </div>

      <PayoffMetaGrid room={room} badge={prefItem.badge} />

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--line)] text-[12px]">
        <span className="text-[var(--muted)] truncate">
          Focus:{' '}
          <strong className="text-[var(--ink)] font-semibold">
            {goalItem.title}
          </strong>
        </span>
        <span className="font-heading font-semibold text-[var(--success-ink)] shrink-0">
          {isTeacher ? '24 Enrolled' : '85%+ Track'}
        </span>
      </div>
    </div>
  );
}

export function OnboardingStepPayoff({
  role,
  goal,
  preference,
  setup,
  isPending,
  onBack,
  onComplete,
}: PayoffProps) {
  const isTeacher = role === 'teacher';

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 min-h-[44px] -ml-1.5 px-1.5 mb-2 text-[13px] font-heading font-semibold text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
      >
        <Lineicons icon={ArrowLeftStroke} size={14} />
        <span>Adjust course setup</span>
      </button>

      <h1 className="font-heading font-bold text-[24px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
        Your workspace is <span className="landing-accent-italic">ready</span>
      </h1>
      <p className="mt-2 mb-5 text-[14px] sm:text-[15px] text-[var(--muted)] leading-relaxed">
        We pre-filled your starter{' '}
        {isTeacher ? 'classroom and QR preset' : 'course and weekly timetable'}{' '}
        so there is no empty screen waiting.
      </p>

      <PayoffPreviewCard
        role={role}
        goal={goal}
        preference={preference}
        setup={setup}
      />

      <button
        type="button"
        disabled={isPending}
        onClick={onComplete}
        className="landing-btn-solid w-full"
      >
        <span>
          {isPending ? 'Preparing Dashboard...' : 'Open My Dashboard'}
        </span>
        <Lineicons icon={ArrowRightStroke} size={16} />
      </button>
    </div>
  );
}
