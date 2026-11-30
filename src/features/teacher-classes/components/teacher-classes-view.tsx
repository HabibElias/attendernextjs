'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Tabs } from '@base-ui/react/tabs';
import {
  useAppPreview,
  type CreateClassInputPayload,
} from '@/components/app/app-preview-context';
import { JoinRequestsPanel } from '@/components/app/join-requests-panel';
import type { WorkspaceMutationOutcome } from '@/components/app/preview-collections';
import type { ClassroomItem } from '@/lib/types/attender';
import { ClassCard, ClassesToolbar } from './class-schedule-list';
import { StudentDirectoryPanel } from './student-directory-panel';

type TeacherClassesTab = 'schedules' | 'directory' | 'requests';

function ScheduleTabPanel({
  classes,
  onCreate,
  onStart,
}: {
  classes: ClassroomItem[];
  onCreate: (
    item: CreateClassInputPayload,
  ) => Promise<WorkspaceMutationOutcome<ClassroomItem>>;
  onStart: (id: number) => void;
}) {
  const [query, setQuery] = useState('');
  const [dayFilter, setDayFilter] = useState<string>('All Days');

  const filtered = classes.filter((cls) => {
    const q = query.toLowerCase();
    const matchesText =
      cls.name.toLowerCase().includes(q) || cls.code.toLowerCase().includes(q);
    const matchesDay =
      dayFilter === 'All Days' ||
      cls.schedules.some((slot) => slot.day === dayFilter);
    return matchesText && matchesDay;
  });

  return (
    <div className="space-y-4">
      <ClassesToolbar
        query={query}
        onQuery={setQuery}
        dayFilter={dayFilter}
        onDayFilter={setDayFilter}
        onCreate={onCreate}
      />
      {filtered.length === 0 ? (
        <div className="app-card p-8 text-center text-[14px] text-[var(--muted)]">
          No matching courses found for your filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((cls) => (
            <ClassCard key={cls.id} item={cls} onStart={onStart} />
          ))}
        </div>
      )}
    </div>
  );
}

function TeacherClassesTabs({
  tab,
  counts,
  onTab,
}: {
  tab: TeacherClassesTab;
  counts: { courses: number; students: number; requests: number };
  onTab: (next: TeacherClassesTab) => void;
}) {
  return (
    <Tabs.Root value={tab} onValueChange={(v) => onTab(v as TeacherClassesTab)}>
      <Tabs.List className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 gap-1">
        <Tabs.Tab
          value="schedules"
          className="min-h-[44px] px-2.5 sm:px-3.5 rounded-lg text-[12px] sm:text-[13px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--primary)] data-[active]:text-white transition-colors whitespace-nowrap"
        >
          Courses ({counts.courses})
        </Tabs.Tab>
        <Tabs.Tab
          value="directory"
          className="min-h-[44px] px-2.5 sm:px-3.5 rounded-lg text-[12px] sm:text-[13px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--primary)] data-[active]:text-white transition-colors whitespace-nowrap"
        >
          Students ({counts.students})
        </Tabs.Tab>
        <Tabs.Tab
          value="requests"
          className="min-h-[44px] px-2.5 sm:px-3.5 rounded-lg text-[12px] sm:text-[13px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--primary)] data-[active]:text-white transition-colors whitespace-nowrap"
        >
          Requests ({counts.requests})
        </Tabs.Tab>
      </Tabs.List>
    </Tabs.Root>
  );
}

export function TeacherClassesView() {
  const router = useRouter();
  const {
    classes,
    directory,
    joinRequests,
    addClass,
    startSession,
    reviewJoinRequest,
  } = useAppPreview();
  const [tab, setTab] = useState<TeacherClassesTab>('schedules');
  const pendingCount = joinRequests.filter(
    (r) => r.status === 'pending',
  ).length;

  return (
    <div className="space-y-4">
      <TeacherClassesTabs
        tab={tab}
        counts={{
          courses: classes.length,
          students: directory.length,
          requests: pendingCount,
        }}
        onTab={setTab}
      />

      {tab === 'directory' ? (
        <StudentDirectoryPanel />
      ) : tab === 'requests' ? (
        <JoinRequestsPanel
          requests={joinRequests}
          role="teacher"
          onReview={reviewJoinRequest}
        />
      ) : (
        <ScheduleTabPanel
          classes={classes}
          onCreate={addClass}
          onStart={async (id) => {
            const created = await startSession(id);
            if (created) router.push(`/sessions/${created.id}`);
          }}
        />
      )}
    </div>
  );
}
