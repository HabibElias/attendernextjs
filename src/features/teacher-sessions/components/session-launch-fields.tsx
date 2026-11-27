'use client';

import { Lineicons } from '@lineiconshq/react-lineicons';
import { MapPin5Stroke } from '@lineiconshq/free-icons';

export const ROTATION_OPTIONS = [
  { value: 30, label: '30s' },
  { value: 60, label: '60s' },
  { value: 120, label: '2 min' },
  { value: 0, label: 'Manual' },
] as const;

export const LATE_OPTIONS = [
  { value: 0, label: 'No cutoff' },
  { value: 10, label: '10 min' },
  { value: 15, label: '15 min' },
  { value: 20, label: '20 min' },
] as const;

const RADIUS_OPTIONS = [25, 50, 100] as const;

export function OptionPills<T extends number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-[12.5px] font-heading font-semibold text-[var(--ink)]">
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              aria-pressed={active}
              className={`min-h-[44px] px-3 rounded-[var(--radius-sm)] text-[12.5px] font-heading font-semibold border transition-colors ${
                active
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                  : 'border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--primary)]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function RadiusPresetBar({
  radiusMeters,
  onRadius,
}: {
  radiusMeters: number;
  onRadius: (next: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--line)]">
      <span className="text-[12px] font-heading font-medium text-[var(--muted)] mr-1">
        Allowed radius:
      </span>
      {RADIUS_OPTIONS.map((r) => (
        <button
          key={r}
          type="button"
          onClick={() => onRadius(r)}
          aria-pressed={radiusMeters === r}
          className={`min-h-[44px] px-3 rounded-[var(--radius-sm)] text-[12px] font-heading font-semibold border transition-colors ${
            radiusMeters === r
              ? 'border-[var(--primary)] bg-[var(--primary-subtle)] text-[var(--primary)]'
              : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]'
          }`}
        >
          {r}m
        </button>
      ))}
    </div>
  );
}

export function GeofenceConfigRow({
  room,
  enabled,
  radiusMeters,
  onToggle,
  onRadius,
}: {
  room: string;
  enabled: boolean;
  radiusMeters: number;
  onToggle: () => void;
  onRadius: (next: number) => void;
}) {
  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 text-[var(--primary)]">
            <Lineicons icon={MapPin5Stroke} size={16} />
          </span>
          <div>
            <p className="text-[13.5px] font-heading font-semibold text-[var(--ink)]">
              Room Proximity Geofence
            </p>
            <p className="text-[12px] text-[var(--muted)]">
              Anchor: {room} GPS zone · blocks out-of-room check-ins (mock)
            </p>
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          onClick={onToggle}
          className={`min-h-[44px] px-3.5 rounded-[var(--radius-sm)] text-[12.5px] font-heading font-semibold border transition-colors ${
            enabled
              ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
              : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]'
          }`}
        >
          {enabled ? 'Enabled' : 'Disabled'}
        </button>
      </div>
      {enabled ? (
        <RadiusPresetBar radiusMeters={radiusMeters} onRadius={onRadius} />
      ) : null}
    </div>
  );
}
