import { ShieldCheck, Zap, FileSpreadsheet } from 'lucide-react';
import { Brand } from '@/components/ui/brand';

const CAPABILITIES = [
  {
    icon: Zap,
    title: 'Instant QR Capture',
    desc: 'Sub-3-second verification via rotating cryptographic tokens.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Proxy Attendance',
    desc: 'Dynamic 5-second token expiration eliminates screenshot forwarding.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Audit-Ready Ledgers',
    desc: 'Exportable attendance records aligned with registrar compliance.',
  },
];

export function AuthShowcase() {
  return (
    <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 bg-[var(--tertiary)] text-white p-12 xl:p-16 flex-col justify-between relative overflow-hidden">
      <div>
        <Brand variant="horizontal" theme="white" priority />
        <div className="mt-12 max-w-lg">
          <h2 className="font-heading font-semibold text-[32px] leading-tight text-white">
            Classroom attendance at the speed of a glance.
          </h2>
          <p className="font-body font-normal text-[18px] text-[var(--secondary)] mt-4 leading-relaxed">
            Eliminate roll-call paperwork with instantaneous dynamic QR
            verification built for modern higher education.
          </p>
        </div>
      </div>

      <div className="my-8 space-y-3 max-w-lg">
        {CAPABILITIES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10"
            >
              <div className="p-2.5 rounded-lg bg-[var(--primary)] text-white shrink-0 mt-0.5">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-[15px] text-white">
                  {item.title}
                </h3>
                <p className="font-body text-[14px] text-white/70 mt-1 leading-snug">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-white/15 pt-6 flex items-center justify-between text-xs text-white/60">
        <span>Attender Education Platform</span>
        <span>Enterprise Academic Security</span>
      </div>
    </div>
  );
}
