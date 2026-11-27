'use client';

import { Dialog } from '@base-ui/react/dialog';
import { Select } from '@base-ui/react/select';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  CheckStroke,
  ChevronDownStroke,
  EyeStroke,
  XmarkCircleStroke,
} from '@lineiconshq/free-icons';
import { QrCodeMatrix } from '@/components/ui/qr-code-matrix';
import type { ClassroomItem, LiveSessionState } from '@/lib/mock/app-data';

export function SessionClassPicker({
  classes,
  selectedId,
  onSelect,
}: {
  classes: ClassroomItem[];
  selectedId: number;
  onSelect: (id: number) => void;
}) {
  const picked = classes.find((c) => c.id === selectedId) ?? classes[0];
  return (
    <Select.Root
      modal={false}
      value={String(selectedId)}
      onValueChange={(v) => v && onSelect(Number(v))}
    >
      <Select.Trigger className="inline-flex items-center justify-between gap-2 min-h-[44px] w-full sm:w-auto sm:min-w-[260px] px-3.5 rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--paper)] text-[13.5px] font-heading font-semibold text-[var(--ink)]">
        <Select.Value>
          {picked ? `${picked.code} · ${picked.name}` : 'Select course'}
        </Select.Value>
        <Lineicons icon={ChevronDownStroke} size={13} />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6} className="z-[120]">
          <Select.Popup className="min-w-[260px] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-xl">
            <Select.List>
              {classes.map((cls) => (
                <Select.Item
                  key={cls.id}
                  value={String(cls.id)}
                  className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13px] text-[var(--ink)] cursor-pointer data-[highlighted]:bg-[var(--primary-subtle)]"
                >
                  <Select.ItemText>
                    {cls.code} · {cls.name}
                  </Select.ItemText>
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

export function ProjectorDialog({
  session,
  className = '',
}: {
  session: LiveSessionState;
  className?: string;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        className={`button button-secondary min-h-[44px] px-3.5 py-2 text-[13px] whitespace-nowrap ${className}`.trim()}
      >
        <Lineicons icon={EyeStroke} size={15} />
        <span>Projector View</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[95] bg-black/70 backdrop-blur-xs" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-[100] w-[min(480px,calc(100vw-24px))] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 text-center space-y-5 shadow-2xl">
          <div className="flex items-center justify-between gap-2">
            <Dialog.Title className="font-heading text-[17px] sm:text-[18px] font-semibold text-[var(--ink)] truncate">
              {session.className} · {session.room}
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close projector mode"
              className="w-11 h-11 rounded-lg inline-flex items-center justify-center text-[var(--muted)] hover:bg-[var(--paper)] shrink-0"
            >
              <Lineicons icon={XmarkCircleStroke} size={18} />
            </Dialog.Close>
          </div>
          <div className="w-full flex justify-center [&>svg]:max-w-full [&>svg]:h-auto">
            <QrCodeMatrix
              size={300}
              value={session.code}
              inactive={!session.isActive}
            />
          </div>
          <div>
            <p className="font-heading text-[34px] sm:text-[44px] font-bold tracking-[0.18em] sm:tracking-[0.22em] text-[var(--ink)] tabular-nums">
              {session.code}
            </p>
            <p className="mt-1 text-[13px] font-heading font-medium text-[var(--muted)] tabular-nums">
              {session.rotationSeconds > 0
                ? `Rotates automatically in ${session.secondsRemaining}s`
                : 'Manual code rotation'}
            </p>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
