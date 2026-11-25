import { Lineicons } from '@lineiconshq/react-lineicons';
import type { LineiconsProps } from '@lineiconshq/react-lineicons';
import {
  Camera1Stroke,
  CheckStroke,
  FileMultipleStroke,
  Shield2CheckStroke,
  UserMultiple4Stroke,
} from '@lineiconshq/free-icons';
import { PhoneStatusBar } from '@/components/ui/phone-status-bar';
import { ScrollReveal } from './scroll-reveal';

interface StepProps {
  icon: LineiconsProps['icon'];
  tone: string;
  title: string;
  body: string;
}

const LEFT_STEPS: StepProps[] = [
  {
    icon: Camera1Stroke,
    tone: 'text-[var(--headline-accent)]',
    title: 'Start a session',
    body: 'Instructors open a live session in one tap, generating a timed QR and 6-digit backup code.',
  },
  {
    icon: UserMultiple4Stroke,
    tone: 'text-[var(--success)]',
    title: 'Students check in',
    body: 'Students scan from their seats or enter the session code in under three seconds.',
  },
];

const RIGHT_STEPS: StepProps[] = [
  {
    icon: Shield2CheckStroke,
    tone: 'text-[var(--ink)]',
    title: 'Live roster updates',
    body: 'Present and late statuses appear immediately with duplicate and expired-code protection.',
  },
  {
    icon: FileMultipleStroke,
    tone: 'text-[var(--primary)]',
    title: 'Export attendance reports',
    body: 'Review per-class attendance rates across the term and download clean CSV summaries.',
  },
];

function StepBlock({ icon, tone, title, body }: StepProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[var(--paper)] border border-[var(--line)] p-6 sm:p-7 shadow-[0_12px_30px_-14px_rgba(14,96,152,0.14)] hover:border-[var(--primary)]/35 transition-colors flex flex-col items-start">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-5 -bottom-5 -rotate-45 opacity-[0.12] ${tone}`}
      >
        <Lineicons icon={icon} size={104} />
      </div>
      <h3 className="relative z-10 font-heading text-[18px] font-semibold text-[var(--ink)] mb-2.5">
        {title}
      </h3>
      <p className="relative z-10 font-body text-[14px] text-[var(--muted)] leading-[1.65] max-w-[30ch]">
        {body}
      </p>
    </div>
  );
}

function QrVectorMatrix() {
  return (
    <div className="relative p-3 rounded-2xl bg-white border border-[var(--line)] shadow-sm mx-auto w-[144px] h-[144px] flex items-center justify-center mb-4">
      <span className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-[var(--accent)] rounded-tl-sm" />
      <span className="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-[var(--accent)] rounded-tr-sm" />
      <span className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-[var(--accent)] rounded-bl-sm" />
      <span className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-[var(--accent)] rounded-br-sm" />
      <svg
        viewBox="0 0 21 21"
        className="w-[104px] h-[104px] text-[#072b4a]"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0 0h7v7H0V0zm1 1v5h5V1H1zm1 1h3v3H2V2zm12-2h7v7h-7V0zm1 1v5h5V1h-5zm1 1h3v3h-3V2zM0 14h7v7H0v-7zm1 1v5h5v-5H1zm1 1h3v3H2v-3z"
        />
        <path
          fill="#0f76b0"
          d="M8 0h2v2H8V0zm3 1h2v1h-2V1zm-3 3h1v2H8V4zm2 0h3v1h-3V4zm-2 3h2v2H8V7zm3 1h2v2h-2V8zm3 0h2v1h-2V8zm3 0h2v2h-2V8zM0 8h2v2H0V8zm3 0h2v1H3V8zm2 2h3v1H5v-1zm-5 1h2v2H0v-2zm3 1h2v1H3v-1zm5 0h2v2H8v-2zm3-1h2v2h-2v-2zm3 1h2v2h-2v-2zm3-1h2v2h-2v-2zm3 2h1v3h-1v-3zM8 15h2v2H8v-2zm3 1h2v2h-2v-2zm-3 3h2v2H8v-2zm3 0h2v2h-2v-2zm3-3h3v2h-3v-2zm4 0h3v2h-3v-2zm-4 3h2v2h-2v-2zm3 0h4v2h-4v-2z"
        />
      </svg>
    </div>
  );
}

function CenterQrPhone() {
  return (
    <div className="order-1 lg:order-2 relative rounded-[32px] bg-[var(--landing-navy)] border border-white/15 pt-12 px-5 overflow-hidden flex items-end justify-center min-h-[420px] sm:min-h-[455px] shadow-[0_22px_50px_-16px_rgba(16,99,158,0.3)]">
      <div className="landing-float-chip landing-float-a px-3 py-1.5 flex items-center gap-2 absolute right-4 top-5 z-20">
        <span className="w-5 h-5 rounded-full bg-[var(--success)] text-white flex items-center justify-center">
          <Lineicons icon={CheckStroke} size={11} strokeWidth={2.4} />
        </span>
        <span className="text-[11px] font-heading font-semibold text-[var(--ink)]">
          QR Verified
        </span>
      </div>

      <div className="landing-phone-flush w-full max-w-[264px] min-h-[385px] flex flex-col justify-between">
        <div>
          <PhoneStatusBar />

          <div className="mx-3 mt-8 mb-3 rounded-xl bg-[var(--primary)] px-3.5 py-2.5 text-white flex items-center justify-between">
            <div>
              <p className="text-[10px] opacity-85 uppercase tracking-wider">
                CS 301 · Room 204
              </p>
              <p className="font-heading text-[13px] font-bold">
                Active Attendance
              </p>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/20">
              Live
            </span>
          </div>
        </div>

        <div className="px-4 pb-8 text-center">
          <p className="font-heading text-[14px] font-bold text-[var(--ink)] mb-3">
            Scan classroom QR
          </p>

          <QrVectorMatrix />

          <div className="rounded-xl bg-[var(--phone-card)] border border-[var(--line)] py-2.5 px-3">
            <p className="text-[10px] text-[var(--muted)] uppercase font-semibold">
              Or enter 6-digit token
            </p>
            <p className="font-heading text-[18px] font-bold tracking-[0.14em] text-[var(--headline-accent)] tabular-nums mt-0.5">
              739 204
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LandingHowItWorks() {
  return (
    <section id="how" className="py-16 md:py-24 bg-[var(--surface)]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <ScrollReveal className="text-center max-w-[660px] mx-auto mb-14">
          <span className="landing-pill mb-5">How it works</span>
          <h2 className="font-heading text-[30px] sm:text-[36px] md:text-[40px] font-bold text-[var(--ink)] tracking-[-0.02em] leading-[1.15] mb-4">
            How does Attender work for{' '}
            <span className="landing-accent-italic text-[var(--headline-accent)]">
              classrooms
            </span>
            ?
          </h2>
          <p className="font-body text-[16px] text-[var(--muted)] leading-[1.7]">
            Four clear steps replace slow roll calls with instant verified
            attendance.
          </p>
        </ScrollReveal>

        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-[1fr_360px_1fr] gap-6 lg:gap-10 items-center">
          <div className="order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5 lg:gap-9">
            {LEFT_STEPS.map((step) => (
              <StepBlock key={step.title} {...step} />
            ))}
          </div>

          <CenterQrPhone />

          <div className="order-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5 lg:gap-9">
            {RIGHT_STEPS.map((step) => (
              <StepBlock key={step.title} {...step} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
