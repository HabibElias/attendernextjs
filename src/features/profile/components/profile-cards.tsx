import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ExitStroke, Locked1Stroke } from '@lineiconshq/free-icons';
import type { UserProfileState } from '@/lib/mock/role-store';

function ProfileAccountLinks() {
  return (
    <>
      <Link
        href="/account/security"
        className="flex-1 sm:flex-initial button button-secondary min-h-[44px] px-4 py-2 text-[13px] whitespace-nowrap"
      >
        <span>Security</span>
      </Link>
      <Link
        href="/signout"
        className="flex-1 sm:flex-initial button button-secondary min-h-[44px] px-4 py-2 text-[13px] whitespace-nowrap"
      >
        <Lineicons icon={ExitStroke} size={15} />
        <span>Sign Out</span>
      </Link>
    </>
  );
}

export function ProfileHeroCard({
  profile,
  roleLabel,
  editAction,
}: {
  profile: UserProfileState;
  roleLabel: string;
  editAction: ReactNode;
}) {
  return (
    <section className="app-card overflow-hidden">
      <div className="h-20 sm:h-24 bg-[var(--landing-navy)] border-b border-white/10 px-5 sm:px-6 pt-4 flex items-start justify-end">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/20 text-white px-3 py-1 text-[11.5px] font-heading font-semibold backdrop-blur-xs">
          <Lineicons icon={Locked1Stroke} size={11} />
          <span>{roleLabel}</span>
        </span>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3.5 sm:gap-4 min-w-0">
          <div className="-mt-10 sm:-mt-12 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-4 border-[var(--surface)] bg-[var(--paper)] shadow-md overflow-hidden shrink-0">
            <Image
              src={profile.photo}
              alt={profile.name}
              width={96}
              height={96}
              priority
              unoptimized={profile.photo.startsWith('data:')}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="min-w-0 pt-0.5 sm:pt-3.5">
            <h2 className="font-heading text-[20px] sm:text-[24px] font-bold tracking-tight text-[var(--ink)] truncate">
              {profile.name}
            </h2>
            <p className="text-[13.5px] text-[var(--muted)] truncate mt-0.5">
              {profile.email}
            </p>
            <p className="text-[12.5px] font-heading font-medium text-[var(--muted)] tabular-nums mt-0.5">
              {profile.department} · {profile.code}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 w-full sm:w-auto sm:pt-3.5 shrink-0">
          {editAction}
          <ProfileAccountLinks />
        </div>
      </div>
    </section>
  );
}

export function ProfileDetailsGrid({
  profile,
  isTeacher,
  courseCount,
}: {
  profile: UserProfileState;
  isTeacher: boolean;
  courseCount: number;
}) {
  const fields = [
    { label: 'Institutional ID', value: profile.code },
    {
      label: isTeacher ? 'Department' : 'Academic Program',
      value: profile.department,
    },
    {
      label: isTeacher ? 'Assigned Courses' : 'Enrolled Courses',
      value: `${courseCount} Active Courses`,
    },
  ];

  return (
    <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
      {fields.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4"
        >
          <dt className="text-[11.5px] font-heading font-semibold uppercase tracking-wider text-[var(--muted)]">
            {item.label}
          </dt>
          <dd className="text-[14.5px] font-heading font-semibold text-[var(--ink)] tabular-nums mt-1">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
