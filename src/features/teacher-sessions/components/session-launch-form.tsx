'use client';

import type { ClassroomItem } from '@/lib/mock/app-data';
import {
  GeofenceConfigRow,
  LATE_OPTIONS,
  OptionPills,
  ROTATION_OPTIONS,
} from './session-launch-fields';
import { SessionClassPicker } from './session-projector-dialog';

export interface SessionDraftState {
  classId: number;
  rotationSeconds: number;
  lateAfterMinutes: number;
  enforceGeofence: boolean;
  geofenceRadiusMeters: number;
}

export function CreateSessionFields({
  classes,
  draft,
  onPatch,
}: {
  classes: ClassroomItem[];
  draft: SessionDraftState;
  onPatch: (patch: Partial<SessionDraftState>) => void;
}) {
  const picked = classes.find((c) => c.id === draft.classId) ?? classes[0];
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-[12.5px] font-heading font-semibold text-[var(--ink)] block">
          Course ({picked?.room ?? 'Room TBA'} · {picked?.enrolledCount ?? 0}{' '}
          students)
        </label>
        <SessionClassPicker
          classes={classes}
          selectedId={draft.classId}
          onSelect={(classId) => onPatch({ classId })}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <OptionPills
          label="Code rotation interval"
          options={ROTATION_OPTIONS}
          value={draft.rotationSeconds}
          onChange={(rotationSeconds) => onPatch({ rotationSeconds })}
        />
        <OptionPills
          label="Mark late after"
          options={LATE_OPTIONS}
          value={draft.lateAfterMinutes}
          onChange={(lateAfterMinutes) => onPatch({ lateAfterMinutes })}
        />
      </div>
      <GeofenceConfigRow
        room={picked?.room ?? 'Room TBA'}
        enabled={draft.enforceGeofence}
        radiusMeters={draft.geofenceRadiusMeters}
        onToggle={() => onPatch({ enforceGeofence: !draft.enforceGeofence })}
        onRadius={(geofenceRadiusMeters) => onPatch({ geofenceRadiusMeters })}
      />
    </div>
  );
}
