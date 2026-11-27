'use client';

import { Input } from '@/components/ui/input';
import type { StarterCoursePreset } from '@/lib/mock/onboarding-options';

export interface QuickSetupValues {
  department: string;
  courseName: string;
  courseCode: string;
  courseRoom: string;
}

export function PresetPills({
  presets,
  activeCode,
  onPick,
}: {
  presets: StarterCoursePreset[];
  activeCode: string;
  onPick: (preset: StarterCoursePreset) => void;
}) {
  return (
    <div className="mb-4">
      <p className="text-[12px] font-heading font-semibold text-[var(--muted)] mb-2">
        Quick-fill starter courses
      </p>
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => {
          const selected =
            activeCode.trim().toUpperCase() === preset.code.toUpperCase();
          return (
            <button
              key={preset.code}
              type="button"
              onClick={() => onPick(preset)}
              className={`min-h-[38px] px-3 py-1.5 rounded-full text-[12px] font-heading font-semibold border transition-colors ${
                selected
                  ? 'bg-[var(--primary-subtle)] border-[var(--primary)] text-[var(--primary)]'
                  : 'bg-[var(--paper)] border-[var(--line)] text-[var(--ink)] hover:border-[var(--primary)]'
              }`}
            >
              {preset.code} · {preset.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function TeacherSetupFields({
  values,
  onChange,
}: {
  values: QuickSetupValues;
  onChange: (patch: Partial<QuickSetupValues>) => void;
}) {
  return (
    <div className="space-y-3.5">
      <div className="field">
        <label htmlFor="courseName" className="field-label">
          Course Name
        </label>
        <Input
          id="courseName"
          value={values.courseName}
          onChange={(e) => onChange({ courseName: e.target.value })}
          placeholder="e.g. Computer Networks"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="field">
          <label htmlFor="courseCode" className="field-label">
            Course Code
          </label>
          <Input
            id="courseCode"
            value={values.courseCode}
            onChange={(e) => onChange({ courseCode: e.target.value })}
            placeholder="e.g. CS 320"
          />
        </div>
        <div className="field">
          <label htmlFor="courseRoom" className="field-label">
            Classroom / Lab
          </label>
          <Input
            id="courseRoom"
            value={values.courseRoom}
            onChange={(e) => onChange({ courseRoom: e.target.value })}
            placeholder="e.g. Hall A2"
          />
        </div>
      </div>
    </div>
  );
}

export function StudentSetupFields({
  values,
  onChange,
}: {
  values: QuickSetupValues;
  onChange: (patch: Partial<QuickSetupValues>) => void;
}) {
  return (
    <div className="space-y-3.5">
      <div className="field">
        <label htmlFor="department" className="field-label">
          Academic Program / Major
        </label>
        <Input
          id="department"
          value={values.department}
          onChange={(e) => onChange({ department: e.target.value })}
          placeholder="e.g. B.Sc. Computer Science"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="field">
          <label htmlFor="studentCourseCode" className="field-label">
            Class Join Code
          </label>
          <Input
            id="studentCourseCode"
            value={values.courseCode}
            onChange={(e) => onChange({ courseCode: e.target.value })}
            placeholder="e.g. CS 301"
          />
        </div>
        <div className="field">
          <label htmlFor="studentCourseName" className="field-label">
            Course Title (optional)
          </label>
          <Input
            id="studentCourseName"
            value={values.courseName}
            onChange={(e) => onChange({ courseName: e.target.value })}
            placeholder="e.g. Software Engineering"
          />
        </div>
      </div>
    </div>
  );
}
