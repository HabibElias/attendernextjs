import type { Metadata } from 'next';
import { AccountSecurityView } from '@/features/account-security/components/account-security-view';
import { loadAccountSecurity } from '@/server/dal/account';

export const metadata: Metadata = { title: 'Security settings — Attender' };

export default async function AccountSecurityPage() {
  const data = await loadAccountSecurity();
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-[24px] font-bold tracking-tight text-[var(--ink)] sm:text-[30px]">
          Security settings
        </h1>
        <p className="mt-1 text-[14px] text-[var(--muted)]">
          Protect your account with a strong password, two-step verification,
          and session control.
        </p>
      </div>
      <AccountSecurityView data={data} />
    </div>
  );
}
