import Image from 'next/image';

const AVATAR_PHOTOS: Record<string, string> = {
  'Prof. Eleanor Vance': '/images/avatars/prof-eleanor.jpg',
  'David Miller': '/images/avatars/student-david.jpg',
};

const AVATAR_TONES = [
  'bg-[var(--primary-subtle)] text-[var(--primary)]',
  'bg-[var(--success-subtle)] text-[var(--success-ink)]',
  'bg-[var(--warning-subtle)] text-[var(--warning-ink)]',
  'bg-[var(--secondary-subtle)] text-[var(--primary)]',
] as const;

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? 'A';
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : '';
  return `${first}${last}`.toUpperCase();
}

function getToneIndex(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash + name.charCodeAt(i)) % AVATAR_TONES.length;
  }
  return AVATAR_TONES[hash];
}

export function UserAvatar({ name, src }: { name: string; src?: string }) {
  const photo = src ?? AVATAR_PHOTOS[name];
  if (photo) {
    return (
      <Image
        src={photo}
        alt={name}
        width={36}
        height={36}
        unoptimized={photo.startsWith('data:')}
        className="w-9 h-9 rounded-full object-cover object-top shrink-0 ring-1 ring-black/10 dark:ring-white/20"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`w-9 h-9 rounded-full inline-flex items-center justify-center text-[12px] font-heading font-bold shrink-0 ${getToneIndex(name)}`}
    >
      {getInitials(name)}
    </span>
  );
}

export function UserIdentityCell({
  name,
  subtitle,
}: {
  name: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-3 min-w-0">
      <UserAvatar name={name} />
      <div className="min-w-0">
        <p className="text-[13.5px] font-heading font-semibold text-[var(--ink)] truncate">
          {name}
        </p>
        <p className="text-[12px] text-[var(--muted)] truncate tabular-nums">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
