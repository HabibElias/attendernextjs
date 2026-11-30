'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { CalendarDaysStroke, PlayStroke } from '@lineiconshq/free-icons';
import { useAppPreview } from '@/components/app/app-preview-context';
import { CalendarGridCard } from '@/components/app/calendar-grid-card';
import { FiveStateFrame } from '@/components/app/five-state-frame';
import { CalendarSkeleton } from '@/components/app/workflow-skeletons';
import { StatusBadge } from '@/components/ui/status-badge';
import type { CalendarEventItem } from '@/lib/mock/analytics-data';
import type { AppRole } from '@/lib/mock/app-data';

const EVENT_BORDER = {
  scheduled: 'border-[var(--primary)]/40',
  present: 'border-[var(--success)]/40',
  late: 'border-[var(--warning)]/50',
  excused: 'border-[var(--secondary)]/45',
  holiday: 'border-[var(--danger)]/40',
} as const;

function EventAgendaRow({
  event,
  role,
  onStartSession,
}: {
  event: CalendarEventItem;
  role: AppRole;
  onStartSession: () => void;
}) {
  const badgeKind =
    event.kind === 'holiday'
      ? 'excused'
      : event.kind === 'scheduled'
        ? 'live'
        : event.kind;

  return (
    <div
      className={`p-4 rounded-xl border bg-[var(--surface)] flex flex-col gap-2.5 ${EVENT_BORDER[event.kind]}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-md border border-[var(--line)] bg-[var(--paper)] px-2 py-0.5 text-[11px] font-heading font-semibold text-[var(--primary)]">
          {event.courseCode}
        </span>
        <StatusBadge kind={badgeKind} />
      </div>
      <p className="font-heading text-[15px] font-semibold text-[var(--ink)]">
        {event.courseName}
      </p>
      <p className="text-[12.5px] text-[var(--muted)] tabular-nums">
        {event.timeRange} · {event.room}
      </p>
      {event.kind !== 'holiday' ? (
        <div className="mt-auto pt-1 flex justify-end">
          {role === 'teacher' ? (
            <button
              type="button"
              onClick={onStartSession}
              className="button button-secondary min-h-[44px] px-3.5 py-2 text-[12.5px]"
            >
              <Lineicons icon={PlayStroke} size={13} />
              <span>Open Session</span>
            </button>
          ) : (
            <Link
              href="/requests"
              className="button button-secondary min-h-[44px] px-3.5 py-2 text-[12.5px]"
            >
              Request Excuse
            </Link>
          )}
        </div>
      ) : null}
    </div>
  );
}

function DayAgendaPanel({
  selectedDate,
  events,
  role,
  onLaunch,
}: {
  selectedDate: string;
  events: CalendarEventItem[];
  role: AppRole;
  onLaunch: (courseCode: string) => void;
}) {
  return (
    <section className="app-card p-5 space-y-4">
      <div className="flex items-center gap-2 pb-3 border-b border-[var(--line)]">
        <Lineicons icon={CalendarDaysStroke} size={16} />
        <h2 className="font-heading text-[16px] font-semibold text-[var(--ink)] tabular-nums">
          Agenda · {selectedDate}
        </h2>
      </div>
      {events.length === 0 ? (
        <p className="py-6 text-center text-[13.5px] text-[var(--muted)]">
          No classes or campus events scheduled for this date.
        </p>
      ) : (
        <div className="space-y-3">
          {events.map((ev) => (
            <EventAgendaRow
              key={ev.id}
              event={ev}
              role={role}
              onStartSession={() => onLaunch(ev.courseCode)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export function CalendarView() {
  const router = useRouter();
  const {
    role,
    viewState,
    setViewState,
    calendarEvents,
    classes,
    startSession,
  } = useAppPreview();
  const [monthIndex, setMonthIndex] = useState(1);
  const [selectedDate, setSelectedDate] = useState(
    () => calendarEvents[0]?.date ?? '2026-11-30',
  );
  const dayEvents = calendarEvents.filter((e) => e.date === selectedDate);

  async function handleLaunch(courseCode: string) {
    const matched = classes.find((c) => c.code === courseCode) ?? classes[0];
    if (!matched) return;
    const created = await startSession(matched.id);
    if (created) router.push(`/sessions/${created.id}`);
  }

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-[24px] font-bold tracking-tight text-[var(--ink)] sm:text-[30px]">
          Course Calendar
        </h1>
        <p className="mt-1 text-[14px] text-[var(--muted)]">
          Inspect scheduled classroom meetings, campus holidays, and attendance
          status per day.
        </p>
      </div>

      <FiveStateFrame
        state={viewState}
        onReset={() => setViewState('success')}
        skeleton={<CalendarSkeleton />}
        emptyTitle="No calendar events scheduled"
        emptyBody="Course meetings and campus holidays will populate once classes are active."
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.9fr] gap-5 items-start">
          <CalendarGridCard
            events={calendarEvents}
            selectedDate={selectedDate}
            monthIndex={monthIndex}
            onMonthChange={setMonthIndex}
            onSelectDate={setSelectedDate}
          />
          <DayAgendaPanel
            selectedDate={selectedDate}
            events={dayEvents}
            role={role}
            onLaunch={handleLaunch}
          />
        </div>
      </FiveStateFrame>
    </div>
  );
}
