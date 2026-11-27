'use client';

import Link from 'next/link';
import { Tabs } from '@base-ui/react/tabs';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  Camera1Stroke,
  CheckCircle1Stroke,
  KeyboardStroke,
  MapPin5Stroke,
  XmarkCircleStroke,
} from '@lineiconshq/free-icons';
import { ChannelBadge, StatusBadge } from '@/components/ui/status-badge';
import type { CheckInReceipt } from '@/lib/mock/app-data';

export function ReceiptsCard({ receipts }: { receipts: CheckInReceipt[] }) {
  return (
    <section className="app-card p-5 space-y-3">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--line)]">
        <h2 className="font-heading text-[16px] font-semibold text-[var(--ink)]">
          Verified Receipts
        </h2>
        <Link
          href="/requests"
          className="text-[12px] font-heading font-semibold text-[var(--primary)] hover:underline"
        >
          Request Excuse
        </Link>
      </div>
      <div className="divide-y divide-[var(--line)]">
        {receipts.map((rec) => (
          <div
            key={rec.id}
            className="py-3 flex flex-wrap items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <p className="text-[14px] font-heading font-semibold text-[var(--ink)] truncate">
                {rec.className}
              </p>
              <p className="text-[12px] text-[var(--muted)] tabular-nums">
                {rec.room} · {rec.timestamp} · Code {rec.codeUsed}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <ChannelBadge channel={rec.channel} />
              <StatusBadge kind={rec.status} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function VerificationModeTabs({
  mode,
  onMode,
}: {
  mode: 'code' | 'camera';
  onMode: (next: 'code' | 'camera') => void;
}) {
  return (
    <Tabs.Root
      value={mode}
      onValueChange={(v) => onMode(v as 'code' | 'camera')}
    >
      <Tabs.List className="grid grid-cols-2 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-1 gap-1">
        <Tabs.Tab
          value="camera"
          className="min-h-[44px] rounded-lg flex items-center justify-center gap-2 text-[13px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--surface)] data-[active]:text-[var(--ink)] data-[active]:shadow-xs"
        >
          <Lineicons icon={Camera1Stroke} size={15} />
          <span>Camera QR</span>
        </Tabs.Tab>
        <Tabs.Tab
          value="code"
          className="min-h-[44px] rounded-lg flex items-center justify-center gap-2 text-[13px] font-heading font-semibold text-[var(--muted)] data-[active]:bg-[var(--surface)] data-[active]:text-[var(--ink)] data-[active]:shadow-xs"
        >
          <Lineicons icon={KeyboardStroke} size={15} />
          <span>Enter Code</span>
        </Tabs.Tab>
      </Tabs.List>
    </Tabs.Root>
  );
}

function DistanceToggleGroup({
  inRange,
  onDistanceChange,
}: {
  inRange: boolean;
  onDistanceChange: (meters: number) => void;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => onDistanceChange(14)}
        className={`min-h-[44px] px-2.5 rounded-lg text-[11.5px] font-heading font-semibold border ${
          inRange
            ? 'border-[var(--primary)] bg-[var(--primary-subtle)] text-[var(--primary)]'
            : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]'
        }`}
      >
        In Room (14m)
      </button>
      <button
        type="button"
        onClick={() => onDistanceChange(185)}
        className={`min-h-[44px] px-2.5 rounded-lg text-[11.5px] font-heading font-semibold border ${
          !inRange
            ? 'border-[var(--danger)] bg-[var(--danger-subtle)] text-[var(--danger-ink)]'
            : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]'
        }`}
      >
        Outside (185m)
      </button>
    </div>
  );
}

export function GeofenceMockBanner({
  room,
  radiusMeters,
  distanceMeters,
  onDistanceChange,
}: {
  room: string;
  radiusMeters: number;
  distanceMeters: number;
  onDistanceChange: (meters: number) => void;
}) {
  const inRange = distanceMeters <= radiusMeters;
  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--paper)] p-3.5 flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex items-start gap-2 text-[12.5px]">
        <span className="mt-0.5 text-[var(--primary)]">
          <Lineicons icon={MapPin5Stroke} size={14} />
        </span>
        <div>
          <p className="font-heading font-semibold text-[var(--ink)]">
            Geofence Active · {room} ({radiusMeters}m radius)
          </p>
          <p className="text-[var(--muted)] tabular-nums">
            Mock GPS:{' '}
            <strong
              className={
                inRange
                  ? 'text-[var(--success-ink)]'
                  : 'text-[var(--danger-ink)]'
              }
            >
              {distanceMeters}m away (
              {inRange ? 'In classroom' : 'Outside zone'})
            </strong>
          </p>
        </div>
      </div>
      <DistanceToggleGroup
        inRange={inRange}
        onDistanceChange={onDistanceChange}
      />
    </div>
  );
}

export function CheckInFeedbackAlert({
  ok,
  message,
}: {
  ok: boolean;
  message: string;
}) {
  return (
    <div
      role="status"
      className={`rounded-xl p-4 flex items-start gap-3 text-[13.5px] font-medium ${
        ok
          ? 'bg-[var(--success-subtle)] text-[var(--success-ink)]'
          : 'bg-[var(--danger-subtle)] text-[var(--danger-ink)]'
      }`}
    >
      <Lineicons
        icon={ok ? CheckCircle1Stroke : XmarkCircleStroke}
        size={18}
        className="shrink-0 mt-0.5"
      />
      <span>{message}</span>
    </div>
  );
}
