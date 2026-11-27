import { AttendanceDonut } from '@/components/ui/charts/attendance-donut';
import { MetricSummaryCard } from '@/components/ui/charts/metric-summary-card';
import type { LiveSessionState } from '@/lib/mock/app-data';
import type { PastSessionRecord } from '@/lib/mock/session-history';

function summarizePastSessions(records: PastSessionRecord[]) {
  let present = 0;
  let late = 0;
  let excused = 0;
  let absent = 0;
  let geofenced = 0;

  for (const rec of records) {
    if (rec.enforceGeofence) geofenced += 1;
    for (const row of rec.roster) {
      if (row.status === 'present') present += 1;
      else if (row.status === 'late') late += 1;
      else if (row.status === 'excused') excused += 1;
      else absent += 1;
    }
  }
  const totalChecks = present + late + excused + absent;
  const turnoutPct =
    totalChecks > 0 ? Math.round(((present + late) / totalChecks) * 100) : 0;

  return { present, late, excused, absent, geofenced, totalChecks, turnoutPct };
}

export function SessionsAnalyticsPanel({
  session,
  pastSessions,
}: {
  session: LiveSessionState;
  pastSessions: PastSessionRecord[];
}) {
  const stats = summarizePastSessions(pastSessions);

  return (
    <div className="space-y-4">
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <MetricSummaryCard
          label="Completed Sessions"
          value={String(pastSessions.length)}
          note="Recorded roll calls"
          tone="primary"
        />
        <MetricSummaryCard
          label="Avg Session Turnout"
          value={`${stats.turnoutPct}%`}
          note={`${stats.present + stats.late} of ${stats.totalChecks} checked in`}
          tone="success"
        />
        <MetricSummaryCard
          label="Geofenced Sessions"
          value={`${stats.geofenced}/${pastSessions.length}`}
          note="Room proximity verified"
        />
        <MetricSummaryCard
          label="Live Rotation"
          value={
            session.isActive
              ? session.rotationSeconds > 0
                ? `${session.rotationSeconds}s`
                : 'Manual'
              : 'Idle'
          }
          note={
            session.isActive ? session.room : 'Open via Create Live Session'
          }
          tone={session.isActive ? 'warning' : 'default'}
        />
      </section>

      <AttendanceDonut
        title="Cumulative Session Outcomes"
        centerLabel="Check-Ins"
        centerValue={String(stats.totalChecks)}
        slices={[
          { label: 'Present', value: stats.present, color: 'var(--success)' },
          { label: 'Late', value: stats.late, color: 'var(--warning)' },
          { label: 'Excused', value: stats.excused, color: 'var(--primary)' },
          { label: 'Absent', value: stats.absent, color: 'var(--danger)' },
        ]}
      />
    </div>
  );
}
