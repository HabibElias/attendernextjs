'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Lineicons } from '@lineiconshq/react-lineicons';
import type { LineiconsProps } from '@lineiconshq/react-lineicons';
import {
  ArrowRightStroke,
  Book1Stroke,
  CheckStroke,
  GraduationCap1Stroke,
} from '@lineiconshq/free-icons';
import { completeOnboardingAction } from '../actions/auth-actions';

interface CardProps {
  value: 'teacher' | 'student';
  selected: boolean;
  onSelect: (v: 'teacher' | 'student') => void;
  title: string;
  description: string;
  icon: LineiconsProps['icon'];
}

function RoleCard({
  value,
  selected,
  onSelect,
  title,
  description,
  icon,
}: CardProps) {
  return (
    <label
      className={`role-card ${selected ? 'selected' : ''}`}
      onClick={() => onSelect(value)}
    >
      <input
        type="radio"
        name="role"
        value={value}
        checked={selected}
        onChange={() => onSelect(value)}
        className="sr-only"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-4 -bottom-4 -rotate-45 text-[var(--primary)] transition-opacity ${
          selected ? 'opacity-[0.16]' : 'opacity-[0.09]'
        }`}
      >
        <Lineicons icon={icon} size={92} />
      </div>

      <div className="relative z-10 flex-1 pr-2">
        <span className="font-heading font-semibold text-[var(--ink)] text-[16px] block mb-1.5">
          {title}
        </span>
        <p className="text-[13px] text-[var(--muted)] leading-[1.6]">
          {description}
        </p>
      </div>

      <span
        className={`relative z-10 w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
          selected
            ? 'bg-[var(--primary)] border-[var(--primary)] text-white'
            : 'border-[var(--line-strong)] bg-[var(--surface)] text-transparent'
        }`}
      >
        <Lineicons icon={CheckStroke} size={12} strokeWidth={2.4} />
      </span>
    </label>
  );
}

export function OnboardingForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [role, setRole] = useState<'teacher' | 'student'>('teacher');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await completeOnboardingAction({
        userId: '22222222-2222-4222-8222-222222222222',
        role,
      });
      if (res.error) setError(res.error.message);
      else if (res.data?.redirectUrl) router.push(res.data.redirectUrl);
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {error && (
        <div className="alert-error" role="alert">
          {error}
        </div>
      )}
      <div className="flex flex-col gap-4 mb-6">
        <RoleCard
          value="teacher"
          selected={role === 'teacher'}
          onSelect={setRole}
          title="Instructor / Faculty"
          icon={Book1Stroke}
          description="Schedule classes, launch dynamic QR sessions, and export compliance attendance logs."
        />
        <RoleCard
          value="student"
          selected={role === 'student'}
          onSelect={setRole}
          title="Student / Learner"
          icon={GraduationCap1Stroke}
          description="Scan classroom QR codes in under 3 seconds, input fallback tokens, and track course records."
        />
      </div>
      <p className="text-xs text-[var(--muted)] text-center mb-6">
        Institutional role assignment is permanent and cannot be changed later.
      </p>
      <button
        type="submit"
        disabled={isPending}
        className="landing-btn-solid w-full"
      >
        <span>
          {isPending
            ? 'Finalizing Profile...'
            : `Confirm as ${role === 'teacher' ? 'Instructor' : 'Student'}`}
        </span>
        <Lineicons icon={ArrowRightStroke} size={16} />
      </button>
    </form>
  );
}
