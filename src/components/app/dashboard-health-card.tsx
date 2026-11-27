import Link from 'next/link';
import { SegmentedProgressTrack } from '@/components/ui/charts/segmented-progress-track';
import { SemiCircleGauge } from '@/components/ui/charts/semi-circle-gauge';
import type { AppRole, ClassroomItem } from '@/lib/mock/app-data';

export function AttendanceHealthCard({
  role,
  classes,
}: {
  role: AppRole;
  classes: ClassroomItem[];
}) {
  const avg = Math.round(
    classes.reduce((sum, item) => sum + item.attendanceRate, 0) /
      Math.max(1, classes.length),
  );

  return (
    <section className="app-card p-5 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-heading text-[15px] sm:text-[16px] font-semibold text-[var(--ink)] truncate">
          {role === 'teacher' ? 'Term Attendance Health' : 'Course Standing'}
        </h2>
        <Link
          href="/classes"
          className="text-[12px] font-heading font-semibold text-[var(--primary)] hover:underline shrink-0 whitespace-nowrap"
        >
          Details
        </Link>
      </div>
      <SemiCircleGauge
        percent={avg}
        label="Overall Score"
        delta="+4.7% vs last month"
      />
      <div className="space-y-3 pt-2 border-t border-[var(--line)]">
        {classes.slice(0, 3).map((cls) => (
          <SegmentedProgressTrack
            key={cls.id}
            label={`${cls.code} · ${cls.name}`}
            percent={cls.attendanceRate}
            detail={`${cls.attendedCount}/${cls.totalSessions}`}
          />
        ))}
      </div>
    </section>
  );
}
