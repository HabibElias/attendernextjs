'use client';

import { Select } from '@base-ui/react/select';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  CheckStroke,
  ChevronDownStroke,
  Trash3Stroke,
} from '@lineiconshq/free-icons';
import { FormFieldError } from '@/components/ui/field-error';
import { Input } from '@/components/ui/input';
import { dayOfWeek } from '@/lib/contracts/classes';
import type { ClassScheduleItem } from '@/lib/types/attender';

export type ScheduleDraft = Omit<ClassScheduleItem, 'id'>;

const DAYS = dayOfWeek.options;

function DaySelect({
  day,
  onChange,
}: {
  day: ClassScheduleItem['day'];
  onChange: (day: ClassScheduleItem['day']) => void;
}) {
  return (
    <Select.Root
      value={day}
      onValueChange={(v) => v && onChange(v as ClassScheduleItem['day'])}
    >
      <Select.Trigger
        aria-label="Meeting day"
        className="field-input flex items-center justify-between gap-1 text-[13px]"
      >
        <Select.Value>{day}</Select.Value>
        <Lineicons icon={ChevronDownStroke} size={12} />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={4} className="z-[120]">
          <Select.Popup className="min-w-[144px] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-xl">
            <Select.List>
              {DAYS.map((d) => (
                <Select.Item
                  key={d}
                  value={d}
                  className="flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] text-[var(--ink)] cursor-pointer data-[highlighted]:bg-[var(--primary-subtle)]"
                >
                  <Select.ItemText>{d}</Select.ItemText>
                  <Select.ItemIndicator>
                    <Lineicons icon={CheckStroke} size={12} />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

export function ScheduleRowFields(props: {
  index: number;
  total: number;
  row: ScheduleDraft;
  endErrors: unknown[];
  submitted: boolean;
  actions: {
    onUpdate: (patch: Partial<ScheduleDraft>) => void;
    onRemove: () => void;
  };
}) {
  const { index, total, row, endErrors, submitted, actions } = props;
  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--paper)]/60 p-3 space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-[1.2fr_1fr_1fr_auto] gap-2.5 items-end">
        <div className="space-y-1">
          <span className="field-label">Day {index + 1}</span>
          <DaySelect
            day={row.day}
            onChange={(day) => actions.onUpdate({ day })}
          />
        </div>
        <label className="block space-y-1">
          <span className="field-label">Start</span>
          <Input
            type="time"
            aria-label={`Schedule ${index + 1} start time`}
            value={row.start}
            onChange={(e) => actions.onUpdate({ start: e.target.value })}
          />
        </label>
        <label className="block space-y-1">
          <span className="field-label">End</span>
          <Input
            type="time"
            aria-label={`Schedule ${index + 1} end time`}
            value={row.end}
            onChange={(e) => actions.onUpdate({ end: e.target.value })}
          />
        </label>
        <button
          type="button"
          disabled={total <= 1}
          onClick={actions.onRemove}
          aria-label={`Remove schedule ${index + 1}`}
          className="h-[42px] w-[42px] rounded-lg border border-[var(--line)] bg-[var(--surface)] inline-flex items-center justify-center text-[var(--muted)] hover:text-[var(--danger-ink)] disabled:opacity-40"
        >
          <Lineicons icon={Trash3Stroke} size={15} />
        </button>
      </div>
      <FormFieldError errors={endErrors} submitted={submitted} />
    </div>
  );
}
