'use client';

import { useRouter } from 'next/navigation';
import { useAppPreview } from '@/components/app/app-preview-context';
import { FiveStateFrame } from '@/components/app/five-state-frame';
import { SessionsHubSkeleton } from '@/components/app/workflow-skeletons';
import { CreateSessionDialog } from '@/features/teacher-sessions/components/create-session-dialog';
import { SessionsHubView } from '@/features/teacher-sessions/components/sessions-hub-view';

export default function SessionsPage() {
  const router = useRouter();
  const { role, viewState, setViewState } = useAppPreview();
  const isDenied = role === 'student' || viewState === 'permission-denied';

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-[24px] font-bold tracking-tight text-[var(--ink)] sm:text-[30px]">
            Attendance Sessions
          </h1>
          <p className="mt-1 text-[14px] text-[var(--muted)]">
            Launch geofenced check-in windows, inspect live progress, and audit
            past sessions.
          </p>
        </div>
        {role === 'teacher' ? <CreateSessionDialog /> : null}
      </div>

      <FiveStateFrame
        state={isDenied ? 'permission-denied' : viewState}
        onReset={() => {
          setViewState('success');
          if (role === 'student') router.push('/dashboard');
        }}
        skeleton={<SessionsHubSkeleton />}
        emptyTitle="No sessions recorded yet"
        emptyBody="Use Create Live Session above to open your first classroom check-in window."
        deniedBody="Session orchestration is reserved for Instructor accounts. Return to your workspace or sign in with an instructor account."
      >
        <SessionsHubView />
      </FiveStateFrame>
    </div>
  );
}
