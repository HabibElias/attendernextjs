import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowRightStroke } from '@lineiconshq/free-icons';
import { ScrollReveal } from './scroll-reveal';
import { ShowcasePhones } from './showcase-phones';

export function LandingShowcaseCta() {
  return (
    <section className="pt-16 pb-6 md:pt-24 md:pb-10 bg-[var(--surface)] overflow-hidden">
      <ScrollReveal className="max-w-[1160px] mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        <h2 className="font-heading text-[30px] sm:text-[38px] md:text-[44px] font-bold text-[var(--ink)] tracking-[-0.02em] leading-[1.12] pb-6 max-w-[620px] mx-auto">
          Ready to make attendance{' '}
          <span className="landing-accent-italic text-[var(--headline-accent)]">
            simple
          </span>
          ?
        </h2>
        <p className="font-body text-[16px] md:text-[18px] text-[var(--muted)] leading-[1.8] max-w-[480px] mx-auto pb-10 text-balance">
          Help your teachers and students record accurate attendance in seconds,
          starting today.
        </p>

        <div className="flex justify-center mb-12">
          <Link href="/signup" className="landing-btn-solid">
            <span>Get started free</span>
            <Lineicons icon={ArrowRightStroke} size={16} />
          </Link>
        </div>

        <ShowcasePhones />
      </ScrollReveal>
    </section>
  );
}
