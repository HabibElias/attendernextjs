'use client';

import { Lineicons } from '@lineiconshq/react-lineicons';
import { PlusStroke } from '@lineiconshq/free-icons';
import { FormFieldError } from '@/components/ui/field-error';
import { Input } from '@/components/ui/input';
import type { CourseFormDraft } from './course-form-schema';
import { ScheduleRowFields, type ScheduleDraft } from './schedule-row-fields';

type FieldErrorsMap = Record<string, unknown[]>;

export function CourseBasicsFields(props: {
  values: CourseFormDraft;
  errors: FieldErrorsMap;
  submitted: boolean;
  onFieldChange: <K extends keyof CourseFormDraft>(
    key: K,
    val: CourseFormDraft[K],
  ) => void;
}) {
  const { values, errors, submitted, onFieldChange } = props;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <label className="block space-y-1.5">
        <span className="field-label">Course Code</span>
        <Input
          value={values.code}
          onChange={(e) => onFieldChange('code', e.target.value)}
          placeholder="CS 301"
        />
        <FormFieldError errors={errors.code ?? []} submitted={submitted} />
      </label>
      <label className="block space-y-1.5">
        <span className="field-label">Room / Hall</span>
        <Input
          value={values.room}
          onChange={(e) => onFieldChange('room', e.target.value)}
          placeholder="Bldg 2, Room 204"
        />
        <FormFieldError errors={errors.room ?? []} submitted={submitted} />
      </label>
      <label className="block space-y-1.5">
        <span className="field-label">Course Title</span>
        <Input
          value={values.name}
          onChange={(e) => onFieldChange('name', e.target.value)}
          placeholder="Software Engineering"
        />
        <FormFieldError errors={errors.name ?? []} submitted={submitted} />
      </label>
      <label className="block space-y-1.5">
        <span className="field-label">Instructor Name</span>
        <Input
          value={values.instructorName}
          onChange={(e) => onFieldChange('instructorName', e.target.value)}
          placeholder="Dr. Abebe Kebede"
        />
        <FormFieldError
          errors={errors.instructorName ?? []}
          submitted={submitted}
        />
      </label>
    </div>
  );
}

export function CourseSchedulesSection(props: {
  schedules: ScheduleDraft[];
  errors: FieldErrorsMap;
  submitted: boolean;
  onChangeSchedules: (next: ScheduleDraft[]) => void;
}) {
  const { schedules, errors, submitted, onChangeSchedules } = props;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="field-label">Weekly Class Schedule</span>
        <button
          type="button"
          onClick={() =>
            onChangeSchedules([
              ...schedules,
              { day: 'Wednesday', start: '09:00', end: '10:30' },
            ])
          }
          className="inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--primary)] hover:underline"
        >
          <Lineicons icon={PlusStroke} size={12} />
          <span>Add day &amp; time</span>
        </button>
      </div>
      <div className="space-y-2">
        {schedules.map((row, idx) => (
          <ScheduleRowFields
            key={idx}
            index={idx}
            total={schedules.length}
            row={row}
            endErrors={errors[`schedules[${idx}].end`] ?? []}
            submitted={submitted}
            actions={{
              onUpdate: (patch) =>
                onChangeSchedules(
                  schedules.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
                ),
              onRemove: () =>
                onChangeSchedules(schedules.filter((_, i) => i !== idx)),
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function CourseFormFooter(props: {
  submitting: boolean;
  submitLabel: string;
  secondaryLabel?: string;
  onSecondaryAction?: () => void;
}) {
  const { submitting, submitLabel, secondaryLabel, onSecondaryAction } = props;
  return (
    <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
      {onSecondaryAction ? (
        <button
          type="button"
          onClick={onSecondaryAction}
          className="button button-secondary min-h-[44px] px-4 py-2 text-[13.5px]"
        >
          {secondaryLabel ?? 'Cancel'}
        </button>
      ) : null}
      <button
        type="submit"
        disabled={submitting}
        className="button button-primary min-h-[44px] px-5 py-2 text-[13.5px]"
      >
        {submitting ? 'Saving…' : submitLabel}
      </button>
    </div>
  );
}
