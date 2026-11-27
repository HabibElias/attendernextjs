import type { ReactNode } from 'react';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  FileMultipleStroke,
  Locked1Stroke,
  RefreshCircle1ClockwiseStroke,
  XmarkCircleStroke,
} from '@lineiconshq/free-icons';
import type { ViewState } from '@/lib/mock/app-data';

function SkeletonState() {
  return (
    <div
      className="space-y-4 animate-pulse"
      aria-busy="true"
      aria-label="Loading workspace"
    >
      <div className="app-card p-5 space-y-3">
        <div className="h-4 w-36 rounded bg-[var(--line)]" />
        <div className="h-8 w-64 rounded bg-[var(--line)]" />
        <div className="h-4 w-48 rounded bg-[var(--line)]" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((row) => (
          <div key={row} className="app-card p-5 space-y-2.5">
            <div className="h-4 w-40 rounded bg-[var(--line)]" />
            <div className="h-3 w-full rounded bg-[var(--line)]" />
            <div className="h-3 w-2/3 rounded bg-[var(--line)]" />
          </div>
        ))}
      </div>
    </div>
  );
}

function NoticeCard({
  icon,
  tone,
  title,
  body,
  action,
}: {
  icon: typeof FileMultipleStroke;
  tone: string;
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="app-card p-8 sm:p-10 text-center w-full max-w-[520px]">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${tone}`}
      >
        <Lineicons icon={icon} size={22} />
      </div>
      <h2 className="font-heading text-[20px] font-semibold text-[var(--ink)]">
        {title}
      </h2>
      <p className="text-[14px] text-[var(--muted)] mt-2 leading-relaxed">
        {body}
      </p>
      {action ? <div className="mt-6 flex justify-center">{action}</div> : null}
    </div>
  );
}

const NOTICE_META = {
  empty: {
    icon: FileMultipleStroke,
    tone: 'bg-[var(--primary-subtle)] text-[var(--primary)]',
    actionLabel: 'Load Sample Workspace',
    actionStyle: 'button button-primary min-h-[44px]',
    showRefreshIcon: false,
  },
  error: {
    icon: XmarkCircleStroke,
    tone: 'bg-[var(--danger-subtle)] text-[var(--danger-ink)]',
    actionLabel: 'Retry Sync',
    actionStyle: 'button button-secondary min-h-[44px]',
    showRefreshIcon: true,
  },
  'permission-denied': {
    icon: Locked1Stroke,
    tone: 'bg-[var(--warning-subtle)] text-[var(--warning-ink)]',
    actionLabel: 'Return to Workspace',
    actionStyle: 'button button-secondary min-h-[44px]',
    showRefreshIcon: false,
  },
} as const;

export function FiveStateFrame({
  state,
  onReset,
  emptyTitle = 'No records scheduled yet',
  emptyBody = 'Create a class or join a live classroom session to populate attendance data.',
  deniedBody = 'This tool is scoped to a different institutional role.',
  skeleton,
  children,
}: {
  state: ViewState;
  onReset: () => void;
  emptyTitle?: string;
  emptyBody?: string;
  deniedBody?: string;
  skeleton?: ReactNode;
  children: ReactNode;
}) {
  if (state === 'loading') return <>{skeleton ?? <SkeletonState />}</>;
  if (state === 'success') return <>{children}</>;

  const cfg = NOTICE_META[state];
  const titles = {
    empty: emptyTitle,
    error: 'Unable to sync attendance service',
    'permission-denied': 'Role permission required',
  } as const;
  const bodies = {
    empty: emptyBody,
    error:
      'Could not reach the Go attendance API. Verify connectivity or retry loading.',
    'permission-denied': deniedBody,
  } as const;

  return (
    <div className="flex-1 flex items-center justify-center py-6">
      <NoticeCard
        icon={cfg.icon}
        tone={cfg.tone}
        title={titles[state]}
        body={bodies[state]}
        action={
          <button type="button" onClick={onReset} className={cfg.actionStyle}>
            {cfg.showRefreshIcon ? (
              <Lineicons icon={RefreshCircle1ClockwiseStroke} size={16} />
            ) : null}
            <span>{cfg.actionLabel}</span>
          </button>
        }
      />
    </div>
  );
}
