'use client';

import { useState, type ReactNode } from 'react';
import { Input } from '@/components/ui/input';

/** Compact form that collects one verification code (and optional extras). */
export function CodeForm({
  label,
  submitLabel,
  onSubmit,
  extra,
}: {
  label: string;
  submitLabel: string;
  onSubmit: (code: string) => Promise<boolean>;
  extra?: ReactNode;
}) {
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (code.trim().length < 6) return;
    setBusy(true);
    const ok = await onSubmit(code.trim());
    setBusy(false);
    if (ok) setCode('');
  }

  const id = `code-${submitLabel.toLowerCase().replaceAll(' ', '-')}`;
  return (
    <form
      onSubmit={submit}
      className="flex flex-col gap-3 sm:flex-row sm:items-end"
    >
      {extra}
      <div className="field flex-1">
        <label htmlFor={id} className="field-label">
          {label}
        </label>
        <Input
          id={id}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          autoComplete="one-time-code"
          inputMode="text"
          placeholder="123456"
          className="font-heading tracking-[0.2em]"
        />
      </div>
      <button
        type="submit"
        disabled={busy || code.trim().length < 6}
        className="button button-primary min-h-[44px] px-5"
      >
        {busy ? 'Checking…' : submitLabel}
      </button>
    </form>
  );
}
