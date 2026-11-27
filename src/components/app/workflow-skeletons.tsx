import {
  SkeletonBone,
  SkeletonDonutCard,
  SkeletonFrame,
  SkeletonListCard,
  SkeletonMetricGrid,
} from './skeleton-primitives';

export function CalendarSkeleton() {
  return (
    <SkeletonFrame label="Loading calendar">
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.9fr] gap-5 items-start">
        <div className="app-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <SkeletonBone className="h-5 w-36" />
            <div className="flex gap-1.5">
              <SkeletonBone className="w-10 h-10 rounded-lg" />
              <SkeletonBone className="w-10 h-10 rounded-lg" />
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 7 }).map((_, idx) => (
              <SkeletonBone key={idx} className="h-4 mx-auto w-7" />
            ))}
            {Array.from({ length: 35 }).map((_, idx) => (
              <div
                key={idx}
                className="h-11 rounded-lg border border-[var(--line)] bg-[var(--paper)]"
              />
            ))}
          </div>
        </div>

        <div className="app-card p-5 space-y-4">
          <div className="pb-3 border-b border-[var(--line)]">
            <SkeletonBone className="h-4 w-44" />
          </div>
          {[1, 2].map((row) => (
            <div
              key={row}
              className="p-4 rounded-xl border border-[var(--line)] space-y-2.5"
            >
              <div className="flex justify-between">
                <SkeletonBone className="h-5 w-16 rounded-md" />
                <SkeletonBone className="h-5 w-20 rounded-full" />
              </div>
              <SkeletonBone className="h-4 w-44" />
              <SkeletonBone className="h-3.5 w-36" />
              <div className="pt-1 flex justify-end">
                <SkeletonBone className="h-10 w-32 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </SkeletonFrame>
  );
}

export function RequestsSkeleton() {
  return (
    <SkeletonFrame label="Loading excuse requests">
      <SkeletonMetricGrid cols={4} count={4} />
      <div className="grid grid-cols-1 xl:grid-cols-[0.85fr_1.45fr] gap-4 items-start">
        <SkeletonDonutCard rows={4} />
        <div className="app-card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <SkeletonBone className="h-10 w-64 rounded-xl" />
            <SkeletonBone className="h-10 w-44 rounded-lg" />
          </div>
          <div className="divide-y divide-[var(--line)]">
            {[1, 2, 3].map((row) => (
              <div key={row} className="py-3.5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <SkeletonBone className="w-9 h-9 rounded-full" />
                    <div className="space-y-1.5">
                      <SkeletonBone className="h-3.5 w-32" />
                      <SkeletonBone className="h-3 w-44" />
                    </div>
                  </div>
                  <SkeletonBone className="h-6 w-20 rounded-full" />
                </div>
                <SkeletonBone className="h-3.5 w-full" />
                <div className="flex justify-end gap-2">
                  <SkeletonBone className="h-10 w-24 rounded-lg" />
                  <SkeletonBone className="h-10 w-24 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SkeletonFrame>
  );
}

export function ScanSkeleton() {
  return (
    <SkeletonFrame label="Loading QR check-in">
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-5 items-start">
        <div className="app-card p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div className="space-y-1.5">
              <SkeletonBone className="h-5 w-44" />
              <SkeletonBone className="h-3.5 w-52" />
            </div>
            <SkeletonBone className="h-6 w-24 rounded-full" />
          </div>
          <SkeletonBone className="h-16 w-full rounded-xl" />
          <SkeletonBone className="h-11 w-full rounded-xl" />
          <div className="rounded-xl border border-[var(--line)] bg-[var(--paper)] p-5 flex flex-col items-center gap-4">
            <SkeletonBone className="w-52 h-52 rounded-xl" />
            <SkeletonBone className="h-11 w-48 rounded-lg" />
          </div>
        </div>
        <SkeletonListCard rows={3} />
      </div>
    </SkeletonFrame>
  );
}

export function SessionsHubSkeleton() {
  return (
    <SkeletonFrame label="Loading sessions overview">
      <div className="app-card p-5 space-y-3">
        <div className="flex justify-between">
          <div className="flex gap-2">
            <SkeletonBone className="h-5 w-16 rounded-md" />
            <SkeletonBone className="h-5 w-24 rounded-md" />
          </div>
          <SkeletonBone className="h-5 w-24 rounded-full" />
        </div>
        <SkeletonBone className="h-6 w-52" />
        <SkeletonBone className="h-3.5 w-64 max-w-full" />
        <div className="pt-3 border-t border-[var(--line)] flex justify-between">
          <SkeletonBone className="h-10 w-28 rounded-lg" />
          <SkeletonBone className="h-10 w-36 rounded-lg" />
        </div>
      </div>

      <SkeletonMetricGrid cols={4} count={4} />
      <SkeletonDonutCard rows={4} />

      <div className="space-y-3.5">
        <SkeletonBone className="h-5 w-56" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((card) => (
            <div key={card} className="app-card p-5 space-y-3">
              <div className="flex justify-between">
                <SkeletonBone className="h-5 w-16 rounded-md" />
                <SkeletonBone className="h-5 w-24 rounded-full" />
              </div>
              <SkeletonBone className="h-5 w-44" />
              <SkeletonBone className="h-3.5 w-56 max-w-full" />
              <div className="pt-3 border-t border-[var(--line)] flex justify-between">
                <SkeletonBone className="h-10 w-28 rounded-lg" />
                <SkeletonBone className="h-10 w-28 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </SkeletonFrame>
  );
}

export function SessionDetailSkeleton({ isLive }: { isLive: boolean }) {
  return (
    <SkeletonFrame label="Loading session details">
      {isLive ? (
        <div className="app-card p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-[268px_1fr] lg:grid-rows-[auto_1fr_auto] gap-3.5 lg:gap-x-6 lg:gap-y-4 items-center">
          <div className="space-y-2 lg:col-start-2 lg:row-start-1">
            <div className="flex justify-between">
              <SkeletonBone className="h-5 w-28 rounded-md" />
              <SkeletonBone className="h-5 w-24 rounded-full" />
            </div>
            <SkeletonBone className="h-6 w-52" />
            <SkeletonBone className="h-3.5 w-60 max-w-full" />
          </div>
          <div className="w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] p-5 flex justify-center lg:col-start-1 lg:row-start-1 lg:row-span-3 lg:h-full lg:items-center">
            <SkeletonBone className="w-[220px] h-[220px] rounded-xl" />
          </div>
          <SkeletonBone className="h-28 w-full rounded-xl lg:col-start-2 lg:row-start-2" />
          <div className="flex justify-between gap-2 lg:col-start-2 lg:row-start-3">
            <SkeletonBone className="h-11 w-36 rounded-lg" />
            <SkeletonBone className="h-11 w-32 rounded-lg" />
          </div>
        </div>
      ) : (
        <div className="app-card p-5 sm:p-6 space-y-3.5">
          <div className="flex justify-between">
            <SkeletonBone className="h-5 w-28 rounded-md" />
            <SkeletonBone className="h-5 w-24 rounded-full" />
          </div>
          <SkeletonBone className="h-8 w-56" />
          <SkeletonBone className="h-4 w-64 max-w-full" />
          <SkeletonBone className="h-5 w-full rounded-full" />
          <div className="pt-3 border-t border-[var(--line)] flex justify-between">
            <SkeletonBone className="h-11 w-36 rounded-lg" />
            <SkeletonBone className="h-11 w-44 rounded-lg" />
          </div>
        </div>
      )}

      <SkeletonListCard rows={4} withActionPill />
    </SkeletonFrame>
  );
}
