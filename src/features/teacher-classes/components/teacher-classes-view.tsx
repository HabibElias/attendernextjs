'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Tabs } from '@base-ui/react/tabs';
import { useAppPreview } from '@/components/app/app-preview-context';
import type { ClassroomItem } from '@/lib/mock/app-data';
import { ClassCard, ClassesToolbar } from './class-schedule-list';
import { StudentDirectoryPanel } from './student-directory-panel';

function ScheduleTabPanel({
  classes,
  onCreate,
  onStart,
}: {
  classes: ClassroomItem[];
  onCreate: (item: ClassroomItem) => void;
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

export function TeacherClassesView() {
  const router = useRouter();
  const { classes, directory, addClass, startSession } = useAppPreview();
  const [tab, setTab] = useState<'schedules' | 'directory'>('schedules');

  return (
    <div className="space-y-4">
      <Tabs.Root
        value={tab}
        onValueChange={(v) => setTab(v as 'schedules' | 'directory')}
      >
        <Tabs.List className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 gap-1">
          <Tabs.Tab
            value="schedules"
            className="min-h-[44px] px-2.5 sm:px-3.5 rounded-lg text-[12px] sm:text-[13px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--primary)] data-[active]:text-white transition-colors whitespace-nowrap"
          >
            Schedules ({classes.length})
          </Tabs.Tab>
          <Tabs.Tab
            value="directory"
            className="min-h-[44px] px-2.5 sm:px-3.5 rounded-lg text-[12px] sm:text-[13px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--primary)] data-[active]:text-white transition-colors whitespace-nowrap"
          >
            Students ({directory.length})
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>

      {tab === 'directory' ? (
        <StudentDirectoryPanel />
      ) : (
        <ScheduleTabPanel
          classes={classes}
          onCreate={addClass}
          onStart={(id) => {
            const created = startSession(id);
            router.push(`/sessions/${created.id}`);
          }}
        />
      )}
    </div>
  );
}
