'use client';

import { Select } from '@base-ui/react/select';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { CheckStroke, ChevronDownStroke } from '@lineiconshq/free-icons';

export function RequestFormSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (val: string) => void;
}) {
  const active = options.find((o) => o.value === value)?.label ?? value;
  return (
    <div className="space-y-1.5">
      <span className="field-label">{label}</span>
      <Select.Root value={value} onValueChange={(v) => v && onChange(v)}>
        <Select.Trigger className="field-input flex items-center justify-between gap-2 text-[13px]">
          <Select.Value>{active}</Select.Value>
          <Lineicons icon={ChevronDownStroke} size={12} />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner sideOffset={4} className="z-[110]">
            <Select.Popup className="min-w-[200px] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-xl">
              <Select.List>
                {options.map((opt) => (
                  <Select.Item
                    key={opt.value}
                    value={opt.value}
                    className="flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] text-[var(--ink)] cursor-pointer data-[highlighted]:bg-[var(--primary-subtle)]"
                  >
                    <Select.ItemText>{opt.label}</Select.ItemText>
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
