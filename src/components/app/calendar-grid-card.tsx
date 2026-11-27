import { Lineicons } from '@lineiconshq/react-lineicons';
import { ChevronLeftStroke, ChevronRightStroke } from '@lineiconshq/free-icons';
import type {
  CalendarEventItem,
  CalendarEventKind,
} from '@/lib/mock/analytics-data';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

const MONTHS = [
  { key: '2026-10', label: 'October 2026', blanks: 3, days: 31 },
  { key: '2026-11', label: 'November 2026', blanks: 6, days: 30 },
  { key: '2026-12', label: 'December 2026', blanks: 1, days: 31 },
] as const;

const DOT_TONES: Record<CalendarEventKind, string> = {
  present: 'bg-[var(--success)]',
  scheduled: 'bg-[var(--primary)]',
  late: 'bg-[var(--warning)]',
  excused: 'bg-[var(--secondary)]',
  holiday: 'bg-[var(--danger)]',
};

function DayCell({
  day,
  monthLabel,
  isoDate,
  events,
  selected,
  onSelect,
}: {
  day: number;
  monthLabel: string;
  isoDate: string;
  events: CalendarEventItem[];
  selected: boolean;
  onSelect: (date: string) => void;
}) {
  const firstEvent = events[0];
  const ariaLabel = firstEvent
    ? `${monthLabel} ${day}: ${firstEvent.courseCode} ${firstEvent.kind}`
    : `${monthLabel} ${day}: no scheduled classes`;

  return (
    <button
      type="button"
      onClick={() => onSelect(isoDate)}
      aria-pressed={selected}
      aria-label={ariaLabel}
      className={`min-h-[44px] sm:min-h-[54px] rounded-xl border p-1.5 flex flex-col items-center justify-center gap-1 transition-colors tabular-nums ${
        selected
          ? 'border-2 border-[var(--primary)] bg-[var(--surface)] text-[var(--primary)] font-bold'
          : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--primary)]'
      }`}
    >
      <span className="text-[13px] font-heading">{day}</span>
      {firstEvent ? (
        <span
          aria-hidden="true"
          className={`w-2 h-2 rounded-full ${DOT_TONES[firstEvent.kind]}`}
        />
      ) : (
        <span className="w-2 h-2" aria-hidden="true" />
      )}
    </button>
  );
}

function CalendarHeader({
  monthLabel,
  canPrev,
  canNext,
  onPrev,
  onNext,
}: {
  monthLabel: string;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h2 className="font-heading text-[17px] font-semibold text-[var(--ink)]">
        {monthLabel}
      </h2>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-label="Previous month"
          disabled={!canPrev}
          onClick={onPrev}
          className="icon-button w-11 h-11"
        >
          <Lineicons icon={ChevronLeftStroke} size={14} />
        </button>
        <button
          type="button"
          aria-label="Next month"
          disabled={!canNext}
          onClick={onNext}
          className="icon-button w-11 h-11"
        >
          <Lineicons icon={ChevronRightStroke} size={14} />
        </button>
      </div>
    </div>
  );
}

function CalendarLegend() {
  const items = [
    { label: 'Attended', tone: 'bg-[var(--success)]' },
    { label: 'Scheduled', tone: 'bg-[var(--primary)]' },
    { label: 'Late', tone: 'bg-[var(--warning)]' },
    { label: 'Holiday', tone: 'bg-[var(--danger)]' },
  ];
  return (
    <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[var(--line)] text-[11.5px] text-[var(--muted)]">
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <span className={`w-2.5 h-2.5 rounded-full ${item.tone}`} />
          {item.label}
        </span>
      ))}
    </div>
  );
}

export function CalendarGridCard({
  events,
  selectedDate,
  monthIndex,
  onMonthChange,
  onSelectDate,
}: {
  events: CalendarEventItem[];
  selectedDate: string;
  monthIndex: number;
  onMonthChange: (nextIndex: number) => void;
  onSelectDate: (date: string) => void;
}) {
  const active = MONTHS[monthIndex] ?? MONTHS[1];
  const days = Array.from({ length: active.days }, (_, i) => i + 1);

  return (
    <section className="app-card p-5 space-y-4">
      <CalendarHeader
        monthLabel={active.label}
        canPrev={monthIndex > 0}
        canNext={monthIndex < MONTHS.length - 1}
        onPrev={() => onMonthChange(Math.max(0, monthIndex - 1))}
        onNext={() =>
          onMonthChange(Math.min(MONTHS.length - 1, monthIndex + 1))
        }
      />
      <div className="grid grid-cols-7 gap-1.5 text-center">
        {WEEKDAYS.map((day) => (
          <span
            key={day}
            className="text-[11px] font-heading font-semibold text-[var(--muted)] py-1"
          >
            {day}
          </span>
        ))}
        {Array.from({ length: active.blanks }, (_, idx) => (
          <span key={`blank-${idx}`} aria-hidden="true" />
        ))}
        {days.map((day) => {
          const isoDate = `${active.key}-${String(day).padStart(2, '0')}`;
          return (
            <DayCell
              key={isoDate}
              day={day}
              monthLabel={active.label}
              isoDate={isoDate}
              events={events.filter((e) => e.date === isoDate)}
              selected={selectedDate === isoDate}
              onSelect={onSelectDate}
            />
          );
        })}
      </div>
      <CalendarLegend />
    </section>
  );
}
