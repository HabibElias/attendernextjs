'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpen, GraduationCap } from 'lucide-react';
import { completeOnboardingAction } from '../actions/auth-actions';

interface CardProps {
  value: 'teacher' | 'student';
  selected: boolean;
  onSelect: (v: 'teacher' | 'student') => void;
  title: string;
  description: string;
  icon: typeof BookOpen;
}

function RoleCard({
  value,
  selected,
  onSelect,
  title,
  description,
  icon: Icon,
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
      <div className="role-icon-box">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <span className="font-bold text-[var(--ink)] text-base block mb-1">
          {title}
        </span>
        <p className="text-xs text-[var(--muted)] leading-relaxed">
          {description}
        </p>
      </div>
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
          icon={BookOpen}
          description="Schedule classes, launch dynamic QR sessions, and export compliance attendance logs."
        />
        <RoleCard
          value="student"
          selected={role === 'student'}
          onSelect={setRole}
          title="Student / Learner"
          icon={GraduationCap}
          description="Scan classroom QR codes in < 3 seconds, input fallback tokens, and track course records."
        />
      </div>
      <p className="text-xs text-[var(--muted)] text-center mb-6">
        Institutional role assignment is permanent and cannot be changed later.
      </p>
      <button
        type="submit"
        disabled={isPending}
        className="button button-primary w-full"
      >
        {isPending
          ? 'Finalizing Profile...'
          : `Confirm as ${role === 'teacher' ? 'Instructor' : 'Student'}`}
      </button>
    </form>
  );
}
