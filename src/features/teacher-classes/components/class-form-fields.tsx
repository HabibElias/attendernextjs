'use client';

import type { FormEvent } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Select } from '@base-ui/react/select';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { CheckStroke, ChevronDownStroke } from '@lineiconshq/free-icons';
import { Input } from '@/components/ui/input';
import { dayOfWeek } from '@/lib/contracts/classes';
import type { ClassScheduleItem } from '@/lib/mock/app-data';

export interface ClassFormState {
  name: string;
  code: string;
  room: string;
  day: ClassScheduleItem['day'];
  start: string;
  end: string;
}

const DAYS = dayOfWeek.options;

function DaySelectField({
  day,
  onChange,
}: {
  day: ClassScheduleItem['day'];
  onChange: (next: ClassScheduleItem['day']) => void;
}) {
  return (
    <div className="space-y-1.5">
      <span className="field-label">Day</span>
      <Select.Root
        value={day}
        onValueChange={(v) => v && onChange(v as ClassScheduleItem['day'])}
      >
        <Select.Trigger className="field-input flex items-center justify-between gap-1 text-[13px]">
          <Select.Value>{day}</Select.Value>
          <Lineicons icon={ChevronDownStroke} size={12} />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner sideOffset={4} className="z-[110]">
            <Select.Popup className="min-w-[140px] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-xl">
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
    </div>
  );
}

function ScheduleRowFields({
  form,
  onPatch,
}: {
  form: ClassFormState;
  onPatch: (patch: Partial<ClassFormState>) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <DaySelectField day={form.day} onChange={(day) => onPatch({ day })} />
      <label className="block space-y-1.5">
        <span className="field-label">Start</span>
        <Input
          type="time"
          value={form.start}
          onChange={(e) => onPatch({ start: e.target.value })}
        />
      </label>
      <label className="block space-y-1.5">
        <span className="field-label">End</span>
        <Input
          type="time"
          value={form.end}
          onChange={(e) => onPatch({ end: e.target.value })}
        />
      </label>
    </div>
  );
}

export function ClassFormBody({
  form,
  error,
  onPatch,
  onSubmit,
}: {
  form: ClassFormState;
  error: string | null;
  onPatch: (patch: Partial<ClassFormState>) => void;
  onSubmit: (e: FormEvent) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="mt-5 space-y-4">
      {error ? (
        <p className="rounded-lg bg-[var(--danger-subtle)] text-[var(--danger-ink)] px-3 py-2 text-[13px] font-medium">
          {error}
        </p>
      ) : null}
      <label className="block space-y-1.5">
        <span className="field-label">Course Name</span>
        <Input
          value={form.name}
          onChange={(e) => onPatch({ name: e.target.value })}
          placeholder="Distributed Systems"
          required
        />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block space-y-1.5">
          <span className="field-label">Code</span>
          <Input
            value={form.code}
            onChange={(e) => onPatch({ code: e.target.value })}
          />
        </label>
        <label className="block space-y-1.5">
          <span className="field-label">Room</span>
          <Input
            value={form.room}
            onChange={(e) => onPatch({ room: e.target.value })}
          />
        </label>
      </div>
      <ScheduleRowFields form={form} onPatch={onPatch} />
      <div className="flex justify-end gap-2.5 pt-2">
        <Dialog.Close className="button button-secondary min-h-[44px] px-4 py-2 text-[13.5px]">
          Cancel
        </Dialog.Close>
        <button
          type="submit"
          className="button button-primary min-h-[44px] px-4 py-2 text-[13.5px]"
        >
          Create Class
        </button>
      </div>
    </form>
  );
}
