import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { CheckStroke, Layers1Stroke } from '@lineiconshq/free-icons';
import { ScrollReveal } from './scroll-reveal';

const FEATURES = [
  'Instant QR & code check-in',
  'Live lecture rosters',
  'Present, late & absent states',
  'Time-bounded fraud checks',
  'Audit-grade CSV exports',
  'Course & term history',
  'Student attendance tracker',
  'Instructor & admin support',
];

function PricingFeatures() {
  return (
    <div className="relative z-10 my-7">
      <p className="text-[12px] font-heading font-semibold uppercase tracking-[0.06em] text-[#DCEEF9] mb-4">
        Includes:
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {FEATURES.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-2.5 text-[14px] text-white font-medium"
          >
            <span className="w-5 h-5 rounded-full bg-[var(--success)] text-white flex items-center justify-center shrink-0">
              <Lineicons icon={CheckStroke} size={11} strokeWidth={2.5} />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LandingPricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-[var(--surface)]">
      <ScrollReveal className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col items-start">
          <span className="landing-pill mb-5">Pricing</span>
          <h2 className="font-heading text-[30px] sm:text-[36px] md:text-[42px] font-bold text-[var(--ink)] leading-[1.15] tracking-[-0.02em] mb-6">
            How much does{' '}
            <span className="landing-accent-italic text-[var(--headline-accent)]">
              Attender
            </span>{' '}
            cost?
          </h2>
          <p className="font-body text-[16px] text-[var(--muted)] leading-[1.7] mb-2">
            Built to be accessible for individual teachers, departments, and
            full schools. Start free with complete core attendance workflows.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="relative overflow-hidden border border-white/15 rounded-[28px] p-7 sm:p-10 bg-[var(--landing-navy)] text-white shadow-[0_24px_56px_-16px_rgba(16,99,158,0.34)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-7 -top-7 -rotate-45 text-white/[0.08]"
            >
              <Lineicons icon={Layers1Stroke} size={136} />
            </div>

            <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-white/15">
              <div>
                <h3 className="font-heading text-[22px] font-bold text-white mb-1">
                  Complete plan
                </h3>
                <p className="text-[14px] text-[#DCEEF9]">
                  Full classroom attendance & reporting toolkit
                </p>
              </div>
              <span className="inline-flex items-center rounded-full border border-[var(--accent-bright)]/40 bg-[var(--accent)]/15 text-[var(--accent-bright)] px-3.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-[0.09em]">
                Free to start
              </span>
            </div>

            <PricingFeatures />

            <Link
              href="/signup"
              className="relative z-10 landing-btn-solid border border-white/25 w-full py-3.5"
            >
              Get started free
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
