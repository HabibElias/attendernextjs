import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  Camera1Stroke,
  CheckStroke,
  UserMultiple4Stroke,
} from '@lineiconshq/free-icons';
import { GlassBackdrop } from '@/components/ui/glass-backdrop';
import { PhoneStatusBar } from '@/components/ui/phone-status-bar';

function FloatingBadges() {
  return (
    <>
      <div className="landing-float-chip landing-float-a rotate-[4deg] hover:rotate-0 transition-transform duration-200 px-3.5 py-2.5 flex items-center gap-2.5 absolute right-1 -top-14 sm:-right-28 sm:-top-6 z-20">
        <span className="w-8 h-8 rounded-full bg-[var(--success)] text-white flex items-center justify-center shrink-0">
          <Lineicons icon={CheckStroke} size={16} strokeWidth={2.2} />
        </span>
        <div>
          <p className="text-[12px] font-heading font-semibold text-[var(--ink)] leading-tight">
            Checked in
          </p>
          <p className="text-[11px] text-[var(--muted)] tabular-nums">
            09:02 AM · Present
          </p>
        </div>
      </div>

      <div className="landing-float-chip landing-float-b -rotate-[4deg] hover:rotate-0 transition-transform duration-200 px-3.5 py-2.5 flex items-center gap-2.5 absolute left-1 bottom-4 sm:-left-32 sm:bottom-24 z-20">
        <span className="w-8 h-8 rounded-full bg-[var(--primary-subtle)] text-[var(--primary)] flex items-center justify-center shrink-0">
          <Lineicons icon={UserMultiple4Stroke} size={16} />
        </span>
        <div>
          <p className="text-[12px] font-heading font-semibold text-[var(--ink)] leading-tight">
            Room 204 Live
          </p>
          <p className="text-[11px] text-[var(--muted)] tabular-nums">
            28 / 32 accounted
          </p>
        </div>
      </div>
    </>
  );
}

export function HeroPhonePreview() {
  return (
    <div className="relative lg:absolute lg:right-0 lg:bottom-0 lg:top-6 lg:w-[48%] rounded-tl-[44px] lg:rounded-tl-[64px] rounded-tr-none rounded-bl-none rounded-br-none border-t border-l border-[var(--glass-border)] pt-20 sm:pt-24 lg:pt-20 px-4 sm:px-10 overflow-hidden flex items-end justify-center min-h-[420px] sm:min-h-[470px] w-full">
      <GlassBackdrop />
      <div className="relative flex items-end justify-center w-full max-w-[300px] sm:max-w-[312px] z-10">
        <FloatingBadges />

        <div className="landing-phone-flush w-full max-w-[274px] sm:max-w-[298px] min-h-[390px] sm:min-h-[440px] relative z-10 flex flex-col justify-between">
          <PhoneStatusBar />
          <div className="px-5 pt-10 pb-10 text-center flex-1 flex flex-col justify-center">
            <p className="inline-flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--headline-accent)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--success)]" />
              Live Session
            </p>
            <h3 className="font-heading text-[19px] font-bold text-[var(--ink)] mt-1">
              Software Eng. 301
            </h3>
            <p className="text-[12px] text-[var(--muted)] pb-6">
              Room 204 · Mon 09:00 AM
            </p>

            <div className="rounded-2xl bg-[var(--phone-card)] border border-[var(--line)] p-4 mb-4">
              <div className="flex items-center justify-center gap-2 text-[var(--headline-accent)] mb-2">
                <Lineicons icon={Camera1Stroke} size={16} />
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  Session Code
                </span>
              </div>
              <p className="font-heading text-[28px] font-bold tracking-[0.12em] text-[var(--ink)] tabular-nums">
                482 915
              </p>
              <p className="text-[11px] text-[var(--muted)] mt-1 tabular-nums">
                Refreshes in 00:42
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <span className="rounded-xl bg-[var(--primary)] text-white text-[12px] font-semibold py-2.5">
                Scan QR
              </span>
              <span className="rounded-xl border border-[var(--line)] bg-[var(--phone-card)] text-[var(--ink)] text-[12px] font-semibold py-2.5">
                Enter Code
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
