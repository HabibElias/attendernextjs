import { Lineicons } from '@lineiconshq/react-lineicons';
import { Envelope1Stroke } from '@lineiconshq/free-icons';
import { ScrollReveal } from './scroll-reveal';

export function LandingContactBanner() {
  return (
    <section id="contact" className="py-10 md:py-16 bg-[var(--surface)]">
      <ScrollReveal className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="rounded-[28px] sm:rounded-[32px] border border-white/15 bg-[var(--landing-navy)] px-7 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_24px_54px_-16px_rgba(16,99,158,0.32)]">
          <h2 className="font-heading text-[26px] sm:text-[34px] font-bold text-white leading-[1.2] tracking-[-0.02em] max-w-[540px]">
            Contact us to{' '}
            <span className="landing-accent-italic text-[var(--accent-bright)]">
              partner
            </span>{' '}
            or get{' '}
            <span className="landing-accent-italic text-[var(--accent-bright)]">
              dedicated
            </span>{' '}
            onboarding
          </h2>

          <a
            href="mailto:hello@attender.app"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] rounded-full bg-[var(--paper)] border border-white/20 hover:bg-[var(--primary-subtle)] font-heading text-[14px] font-semibold px-6 py-3 transition-colors shrink-0"
          >
            <Lineicons
              icon={Envelope1Stroke}
              size={16}
              className="text-[var(--headline-accent)]"
            />
            <span className="text-[var(--ink)]">Contact us</span>
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}
