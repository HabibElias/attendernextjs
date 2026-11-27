'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowRightStroke } from '@lineiconshq/free-icons';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/ui/password-input';
import { writeOnboardingSeed } from '@/lib/mock/onboarding-store';
import { signupAction } from '../actions/auth-actions';

interface IdentityProps {
  fullName: string;
  setFullName: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  disabled: boolean;
}

function IdentityFields({
  fullName,
  setFullName,
  email,
  setEmail,
  disabled,
}: IdentityProps) {
  return (
    <>
      <div className="field">
        <label htmlFor="fullName" className="field-label">
          Full Name
        </label>
        <Input
          id="fullName"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="e.g. Dr. Jane Smith"
          required
          disabled={disabled}
        />
      </div>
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
    </>
  );
}

interface SecretProps {
  pass: string;
  setPass: (v: string) => void;
  confirm: string;
  setConfirm: (v: string) => void;
  disabled: boolean;
}

function PasswordFields({
  pass,
  setPass,
  confirm,
  setConfirm,
  disabled,
}: SecretProps) {
  return (
    <>
      <div className="field">
        <label htmlFor="pass" className="field-label">
          Password
        </label>
        <PasswordInput
          id="pass"
          label="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="••••••••"
          required
          disabled={disabled}
        />
      </div>
      <div className="field">
        <label htmlFor="confirm" className="field-label">
          Confirm Password
        </label>
        <PasswordInput
          id="confirm"
          label="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="••••••••"
          required
          disabled={disabled}
        />
      </div>
    </>
  );
}

function SignupActions({ isPending }: { isPending: boolean }) {
  return (
    <>
      <button
        type="submit"
        disabled={isPending}
        className="landing-btn-solid w-full mt-4"
      >
        <span>
          {isPending ? 'Creating Account...' : 'Continue to Role Setup'}
        </span>
        <Lineicons icon={ArrowRightStroke} size={16} />
      </button>
      <p className="auth-footer">
        Already have an account?{' '}
        <Link href="/login" className="text-link">
          Sign In
        </Link>
      </p>
    </>
  );
}

export function SignupForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    startTransition(async () => {
      const res = await signupAction({ fullName, email, password });
      if (res.error) setError(res.error.message);
      else if (res.data?.redirectUrl) {
        writeOnboardingSeed({ fullName, email });
        router.push(res.data.redirectUrl);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {error && (
        <div className="alert-error" role="alert">
          {error}
        </div>
      )}
      <IdentityFields
        fullName={fullName}
        setFullName={setFullName}
        email={email}
        setEmail={setEmail}
        disabled={isPending}
      />
      <PasswordFields
        pass={password}
        setPass={setPassword}
        confirm={confirmPassword}
        setConfirm={setConfirmPassword}
        disabled={isPending}
      />
      <SignupActions isPending={isPending} />
    </form>
  );
}
