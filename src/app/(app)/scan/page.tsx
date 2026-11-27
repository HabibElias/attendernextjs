'use client';

import { useRouter } from 'next/navigation';
import { useAppPreview } from '@/components/app/app-preview-context';
import { FiveStateFrame } from '@/components/app/five-state-frame';
import { ScanSkeleton } from '@/components/app/workflow-skeletons';
import { CheckInTerminal } from '@/features/attendance-qr/components/check-in-terminal';

export default function ScanPage() {
  const router = useRouter();
  const { role, viewState, setViewState } = useAppPreview();
  const isDenied = role === 'teacher' || viewState === 'permission-denied';

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-[24px] font-bold tracking-tight text-[var(--ink)] sm:text-[30px]">
          QR Check-In
        </h1>
        <p className="mt-1 text-[14px] text-[var(--muted)]">
          Submit your classroom code or scan the live session display to record
          attendance.
        </p>
      </div>

      <FiveStateFrame
        state={isDenied ? 'permission-denied' : viewState}
        onReset={() => {
          setViewState('success');
          if (role === 'teacher') router.push('/dashboard');
        }}
        skeleton={<ScanSkeleton />}
        emptyTitle="No receipts yet"
        emptyBody="Submit a session code when your instructor opens classroom check-in."
        deniedBody="QR check-in is reserved for Student accounts. Return to your workspace or sign in with a student account."
      >
        <CheckInTerminal />
      </FiveStateFrame>
    </div>
  );
}
