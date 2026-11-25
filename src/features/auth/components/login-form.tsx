'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowRightStroke } from '@lineiconshq/free-icons';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/ui/password-input';
import { loginAction } from '../actions/auth-actions';

interface DemoProps {
  onFill: (type: 'teacher' | 'student') => void;
  disabled: boolean;
}

function DemoButtons({ onFill, disabled }: DemoProps) {
  return (
    <div className="mt-6 pt-5 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
      <span>Demo quick fill:</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onFill('teacher')}
          disabled={disabled}
          className="px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--paper)] font-semibold text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
        >
          Instructor
        </button>
        <button
          type="button"
          onClick={() => onFill('student')}
          disabled={disabled}
          className="px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--paper)] font-semibold text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
        >
          Student
        </button>
      </div>
    </div>
  );
}

interface FieldsProps {
  email: string;
  setEmail: (v: string) => void;
  pass: string;
  setPass: (v: string) => void;
  disabled: boolean;
}

function LoginFields({
  email,
  setEmail,
  pass,
  setPass,
  disabled,
}: FieldsProps) {
  return (
    <>
      <div className="field">
        <label htmlFor="email" className="field-label">
          Academic Email
        </label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@university.edu"
          required
          disabled={disabled}
        />
      </div>
      <div className="field">
        <label htmlFor="password" className="field-label">
          Password
        </label>
        <PasswordInput
          id="password"
          label="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="••••••••"
          required
          disabled={disabled}
        />
      </div>
    </>
  );
}

export function LoginForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  function fillDemo(type: 'teacher' | 'student') {
    setEmail(
      type === 'teacher' ? 'teacher@attender.com' : 'student@attender.com',
    );
    setPassword(type === 'teacher' ? 'TeacherPass123!' : 'StudentPass123!');
    setError(null);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await loginAction({ email, password });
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
      <LoginFields
        email={email}
        setEmail={setEmail}
        pass={password}
        setPass={setPassword}
        disabled={isPending}
      />
      <button
        type="submit"
        disabled={isPending}
        className="landing-btn-solid w-full mt-4"
      >
        <span>{isPending ? 'Signing in...' : 'Sign In'}</span>
        <Lineicons icon={ArrowRightStroke} size={16} />
      </button>
      <DemoButtons onFill={fillDemo} disabled={isPending} />
      <p className="auth-footer">
        Don&apos;t have an account?{' '}
        <Link href="/signup" className="text-link">
          Create account
        </Link>
      </p>
    </form>
  );
}
