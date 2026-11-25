export function PhoneStatusBar({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`flex items-center justify-between bg-[var(--phone-screen)] ${
        compact ? 'px-3.5 pt-2.5 pb-1.5' : 'px-4 pt-3 pb-2'
      }`}
    >
      <span
        className={`${
          compact ? 'text-[10px]' : 'text-[11px]'
        } font-semibold text-[var(--ink)] tabular-nums`}
      >
        9:02
      </span>

      <span
        aria-hidden="true"
        className={`${
          compact ? 'w-12 h-3.5' : 'w-16 h-4'
        } rounded-full bg-[#05070a] border border-white/15 flex items-center justify-end pr-1.5 shadow-inner`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#163854] ring-1 ring-[#4db3e6]/35" />
      </span>

      <div className="flex items-center gap-1" aria-hidden="true">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink)] opacity-75" />
        <span className="w-3 h-1.5 rounded-full bg-[var(--ink)] opacity-75" />
      </div>
    </div>
  );
}
