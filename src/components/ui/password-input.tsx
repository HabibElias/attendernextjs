'use client';

import { useState, type ComponentProps } from 'react';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { EyeStroke, Locked1Stroke } from '@lineiconshq/free-icons';
import { Input } from './input';

type Props = Omit<ComponentProps<typeof Input>, 'type'> & { label: string };

export function PasswordInput({ label, disabled, id, ...props }: Props) {
  const [visible, setVisible] = useState(false);
  const action = visible ? `Hide ${label}` : `Show ${label}`;

  return (
    <div className="relative flex items-center">
      <Input
        {...props}
        id={id}
        type={visible ? 'text' : 'password'}
        disabled={disabled}
        className="pr-12"
      />
      <button
        type="button"
        disabled={disabled}
        aria-label={action}
        aria-controls={id}
        title={action}
        onClick={() => setVisible((prev) => !prev)}
        className="absolute right-1.5 w-10 h-10 rounded-lg inline-flex items-center justify-center text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
      >
        <Lineicons icon={visible ? Locked1Stroke : EyeStroke} size={17} />
      </button>
    </div>
  );
}
