'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { PasswordInput } from '@/components/ui/password-input';
import { disableMfaAction } from '../actions/mfa-actions';
import { CodeForm } from './code-form';

/** Turning MFA off needs the password and a current code. */
export function MfaDisableForm() {
  const [password, setPassword] = useState('');

  async function disable(code: string) {
    const res = await disableMfaAction({ password, code });
    if (res.error) {
      toast.error(res.error.message);
      return false;
    }
    toast.success(res.data.message);
    setPassword('');
    return true;
  }

  return (
    <CodeForm
      label="Authenticator or backup code"
      submitLabel="Turn off"
      onSubmit={disable}
      extra={
        <div className="field flex-1">
          <label htmlFor="mfa-off-password" className="field-label">
            Password
          </label>
          <PasswordInput
            id="mfa-off-password"
            label="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      }
    />
  );
}
