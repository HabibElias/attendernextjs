import {
  CheckinMockup,
  ReportsMockup,
  RosterMockup,
  StatusMockup,
} from './bento-mockups';
import { ScrollReveal } from './scroll-reveal';

function CardOne() {
  return (
    <ScrollReveal className="lg:col-span-7 flex" delayMs={0}>
      <div className="landing-bento-card w-full grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr] items-stretch">
        <div className="bg-white/[0.04] border-b md:border-b-0 md:border-r border-white/10 flex items-end justify-center">
          <CheckinMockup />
        </div>
        <div className="p-8 sm:p-10 flex flex-col items-center justify-center text-center">
          <h3 className="font-heading text-[21px] md:text-[23px] font-semibold text-white leading-snug mb-4">
            Check in in seconds
          </h3>
          <p className="font-body text-[15px] text-[#DCEEF9] leading-[1.75] max-w-[32ch]">
            Students scan the live classroom QR or enter the 6-digit token once,
            receiving instant timestamped confirmation.
          </p>
        </div>
      </div>
    </ScrollReveal>
  );
}

function CardTwo() {
  return (
    <ScrollReveal className="lg:col-span-5 flex" delayMs={70}>
      <div className="landing-bento-card w-full flex flex-col justify-between">
        <div className="bg-white/[0.04] border-b border-white/10 pt-2 pb-4">
          <RosterMockup />
        </div>
        <div className="p-8 sm:p-9 text-center flex flex-col items-center justify-center flex-1">
          <h3 className="font-heading text-[20px] font-semibold text-white leading-snug mb-4">
            See who is in class
          </h3>
          <p className="font-body text-[15px] text-[#DCEEF9] leading-[1.75] max-w-[34ch]">
            Live lecture rosters update in real time with present, late, and
            remaining counts.
          </p>
        </div>
      </div>
    </ScrollReveal>
  );
}

function CardThree() {
  return (
    <ScrollReveal className="lg:col-span-5 flex" delayMs={0}>
      <div className="landing-bento-card w-full flex flex-col justify-between">
        <div className="p-8 sm:p-9 text-center flex flex-col items-center justify-center flex-1">
          <h3 className="font-heading text-[20px] font-semibold text-white leading-snug mb-4">
            Clear status for everyone
          </h3>
          <p className="font-body text-[15px] text-[#DCEEF9] leading-[1.75] max-w-[34ch]">
            Dual-signal badges pair clear labels with time-bounded verification
            to prevent proxy check-ins.
          </p>
        </div>
        <div className="bg-white/[0.04] border-t border-white/10 pt-2">
          <StatusMockup />
        </div>
      </div>
    </ScrollReveal>
  );
}

function CardFour() {
  return (
    <ScrollReveal className="lg:col-span-7 flex" delayMs={70}>
      <div className="landing-bento-card w-full grid grid-cols-1 md:grid-cols-[0.92fr_1.08fr] items-stretch">
        <div className="p-8 sm:p-10 flex flex-col items-center justify-center text-center order-2 md:order-1">
          <h3 className="font-heading text-[21px] md:text-[23px] font-semibold text-white leading-snug mb-4">
            Attendance you can trust
          </h3>
          <p className="font-body text-[15px] text-[#DCEEF9] leading-[1.75] max-w-[32ch]">
            Weekly and term attendance trends per course and student, ready to
            audit and export as CSV.
          </p>
        </div>
        <div className="bg-white/[0.04] border-b md:border-b-0 md:border-l border-white/10 flex items-center justify-center order-1 md:order-2">
          <ReportsMockup />
        </div>
      </div>
    </ScrollReveal>
  );
}

export function LandingBentoFeatures() {
  return (
    <section id="features" className="py-16 md:py-24 bg-[var(--surface)]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <ScrollReveal className="text-center max-w-[660px] mx-auto mb-16">
          <span className="landing-pill mb-5">Features</span>
          <h2 className="font-heading text-[30px] sm:text-[36px] md:text-[40px] font-bold text-[var(--ink)] tracking-[-0.02em] leading-[1.15]">
            Features built for{' '}
            <span className="landing-accent-italic text-[var(--headline-accent)]">
              students
            </span>{' '}
            and{' '}
            <span className="landing-accent-italic text-[var(--headline-accent)]">
              teachers
            </span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <CardOne />
          <CardTwo />
          <CardThree />
          <CardFour />
        </div>
      </div>
    </section>
  );
}
