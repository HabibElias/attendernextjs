import type { AppRole } from '@/lib/mock/app-data';
import {
  SkeletonBone,
  SkeletonFrame,
  SkeletonListCard,
  SkeletonMetricGrid,
} from './skeleton-primitives';

const CHART_BAR_HEIGHTS = ['h-16', 'h-20', 'h-14', 'h-24', 'h-20', 'h-28'];

export function DashboardSkeleton() {
  return (
    <SkeletonFrame label="Loading dashboard">
      <div className="app-card p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <SkeletonBone className="h-5 w-24 rounded-full" />
          <SkeletonBone className="h-5 w-20 rounded-full" />
        </div>
        <SkeletonBone className="h-7 w-64" />
        <SkeletonBone className="h-4 w-72 max-w-full" />
        <div className="pt-2 flex gap-2">
          <SkeletonBone className="h-11 w-36 rounded-lg" />
          <SkeletonBone className="h-11 w-32 rounded-lg" />
        </div>
      </div>

      <SkeletonMetricGrid cols={4} count={4} />

      <div className="grid grid-cols-1 xl:grid-cols-[1.35fr_1fr] gap-4">
        <div className="app-card p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <SkeletonBone className="h-4 w-44" />
            <SkeletonBone className="h-4 w-28" />
          </div>
          <div className="h-40 flex items-end justify-between gap-3 pt-4">
            {CHART_BAR_HEIGHTS.map((heightClass, idx) => (
              <div
                key={idx}
                className="flex-1 flex flex-col items-center gap-2"
              >
                <SkeletonBone
                  className={`w-full max-w-[40px] rounded-t-md ${heightClass}`}
                />
                <SkeletonBone className="h-3 w-8" />
              </div>
            ))}
          </div>
        </div>
        <div className="app-card p-5 space-y-4">
          <SkeletonBone className="h-4 w-40" />
          {[1, 2, 3].map((row) => (
            <div key={row} className="space-y-2">
              <div className="flex justify-between">
                <SkeletonBone className="h-3.5 w-36" />
                <SkeletonBone className="h-3.5 w-12" />
              </div>
              <SkeletonBone className="h-2.5 w-full rounded-full" />
            </div>
          ))}
        </div>
      </div>

      <SkeletonListCard rows={4} />
    </SkeletonFrame>
  );
}

export function ClassesSkeleton({ role }: { role: AppRole }) {
  return (
    <SkeletonFrame label="Loading classes">
      <div className="inline-flex rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 gap-1.5">
        <SkeletonBone className="h-10 w-36 rounded-lg" />
        <SkeletonBone className="h-10 w-36 rounded-lg" />
      </div>

      {role === 'teacher' ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2 flex-1">
            <SkeletonBone className="h-11 w-56 rounded-lg" />
            <SkeletonBone className="h-11 w-32 rounded-lg" />
          </div>
          <SkeletonBone className="h-11 w-32 rounded-lg" />
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((card) => (
          <div key={card} className="app-card p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <SkeletonBone className="h-5 w-16 rounded-md" />
              <SkeletonBone className="h-5 w-20 rounded-full" />
            </div>
            <SkeletonBone className="h-5 w-48" />
            <SkeletonBone className="h-3.5 w-60 max-w-full" />
            <SkeletonBone className="h-2.5 w-full rounded-full" />
            <div className="pt-2 border-t border-[var(--line)] flex justify-between">
              <SkeletonBone className="h-10 w-24 rounded-lg" />
              <SkeletonBone className="h-10 w-28 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </SkeletonFrame>
  );
}

export function ClassDetailSkeleton() {
  return (
    <SkeletonFrame label="Loading course details">
      <div className="app-card p-5 sm:p-6 space-y-3.5">
        <div className="flex items-center justify-between">
          <SkeletonBone className="h-5 w-16 rounded-md" />
          <SkeletonBone className="h-5 w-20 rounded-full" />
        </div>
        <SkeletonBone className="h-8 w-64 max-w-full" />
        <SkeletonBone className="h-4 w-72 max-w-full" />
        <SkeletonBone className="h-4 w-48" />
        <div className="pt-3 border-t border-[var(--line)] flex justify-between">
          <SkeletonBone className="h-11 w-32 rounded-lg" />
          <SkeletonBone className="h-11 w-40 rounded-lg" />
        </div>
      </div>

      <SkeletonMetricGrid cols={3} count={3} />
      <SkeletonListCard rows={4} />
    </SkeletonFrame>
  );
}
