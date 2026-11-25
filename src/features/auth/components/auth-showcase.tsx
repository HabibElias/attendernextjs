import { Lineicons } from '@lineiconshq/react-lineicons';
import type { LineiconsProps } from '@lineiconshq/react-lineicons';
import {
  Bolt2Stroke,
  CheckStroke,
  FileMultipleStroke,
  Shield2CheckStroke,
} from '@lineiconshq/free-icons';
import { Brand } from '@/components/ui/brand';

interface CapabilityItem {
  icon: LineiconsProps['icon'];
  title: string;
  desc: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    icon: Bolt2Stroke,
    title: 'Instant QR Capture',
    desc: 'Sub-3-second verification via rotating cryptographic tokens.',
  },
  {
    icon: Shield2CheckStroke,
    title: 'Zero Proxy Attendance',
    desc: 'Dynamic token expiration eliminates screenshot forwarding.',
  },
  {
    icon: FileMultipleStroke,
    title: 'Audit-Ready Ledgers',
    desc: 'Exportable attendance records aligned with registrar compliance.',
  },
];

function CapabilityCard({ icon, title, desc }: CapabilityItem) {
  return (
    <div className="relative overflow-hidden p-5 rounded-2xl bg-white/[0.06] border border-white/14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -bottom-4 -rotate-45 text-white/[0.09]"
      >
        <Lineicons icon={icon} size={86} />
      </div>
      <h3 className="relative z-10 font-heading font-semibold text-[15px] text-white mb-1.5">
        {title}
      </h3>
      <p className="relative z-10 font-body text-[14px] text-[#DCEEF9] leading-relaxed max-w-[40ch]">
        {desc}
      </p>
    </div>
  );
}

export function AuthShowcase() {
  return (
    <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 p-4 xl:p-5 bg-[var(--surface)]">
      <div className="w-full rounded-[36px] bg-[var(--landing-navy)] text-white p-10 xl:p-14 flex flex-col justify-between relative overflow-hidden border border-white/15 shadow-[0_24px_54px_-16px_rgba(16,99,158,0.28)]">
        <div>
          <Brand variant="horizontal" theme="white" priority />
          <div className="mt-12 max-w-lg">
            <h2 className="font-heading font-bold text-[34px] xl:text-[38px] leading-[1.15] tracking-[-0.02em] text-white">
              Classroom attendance at the speed of a glance.
            </h2>
          </div>
        </div>

        <div className="my-8 space-y-3.5 max-w-lg">
          {CAPABILITIES.map((item) => (
            <CapabilityCard key={item.title} {...item} />
          ))}
        </div>

        <div className="border-t border-white/15 pt-5 flex items-center justify-between text-[12px] text-[#DCEEF9]">
          <span className="inline-flex items-center gap-2 font-medium text-white">
            <span className="w-5 h-5 rounded-full bg-[var(--success)] text-white flex items-center justify-center">
              <Lineicons icon={CheckStroke} size={11} strokeWidth={2.4} />
            </span>
            Live QR &amp; Token Ready
          </span>
          <span>Attender Education Platform</span>
        </div>
      </div>
    </div>
  );
}
