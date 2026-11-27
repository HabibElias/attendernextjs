import { SkeletonBone, SkeletonFrame } from './skeleton-primitives';

function ProfileHeroSkeleton() {
  return (
    <div className="app-card overflow-hidden">
      <div className="h-20 sm:h-24 bg-[var(--line)]/60 px-5 sm:px-6 pt-4 flex justify-end">
        <SkeletonBone className="h-6 w-36 rounded-full" />
      </div>
      <div className="px-5 pb-5 sm:px-6 sm:pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-start gap-3.5 sm:gap-4 flex-1">
          <SkeletonBone className="-mt-10 sm:-mt-12 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-4 border-[var(--surface)] shrink-0" />
          <div className="space-y-2 flex-1 pt-0.5 sm:pt-3.5">
            <SkeletonBone className="h-6 w-52 max-w-full" />
            <SkeletonBone className="h-3.5 w-48 max-w-full" />
            <SkeletonBone className="h-3.5 w-40 max-w-full" />
          </div>
        </div>
        <div className="flex gap-2.5 w-full sm:w-auto sm:pt-3.5">
          <SkeletonBone className="h-11 flex-1 sm:w-32 rounded-lg" />
          <SkeletonBone className="h-11 flex-1 sm:w-28 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <SkeletonFrame label="Loading profile">
      <ProfileHeroSkeleton />
      <div className="app-card p-5 sm:p-6 space-y-5">
        <div className="flex justify-between pb-3 border-b border-[var(--line)]">
          <SkeletonBone className="h-4 w-44" />
          <SkeletonBone className="h-5 w-24 rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {[1, 2, 3].map((cell) => (
            <div
              key={cell}
              className="rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4 space-y-2"
            >
              <SkeletonBone className="h-3 w-24" />
              <SkeletonBone className="h-4 w-36 max-w-full" />
            </div>
          ))}
        </div>
      </div>
    </SkeletonFrame>
  );
}
