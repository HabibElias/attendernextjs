import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowRightStroke } from '@lineiconshq/free-icons';
import { HeroPhonePreview } from './hero-phone-preview';

function HeroCopy() {
  return (
    <div className="flex flex-col items-start">
      <h1 className="font-heading text-[40px] sm:text-[50px] md:text-[58px] font-bold leading-[1.08] text-[var(--ink)] tracking-[-0.03em] text-balance">
        Check in fast,{' '}
        <span className="landing-accent-italic text-[var(--headline-accent)]">
          every class
        </span>
      </h1>

      <p className="font-body text-[16px] sm:text-[18px] text-[var(--muted)] leading-[1.8] max-w-[440px] pt-8">
        Attender records classroom attendance in under three seconds using
        dynamic QR codes and live rosters. No roll calls, no paper sheets.
      </p>

      <div className="flex flex-wrap items-center gap-4 mt-11">
        <Link href="/signup" className="landing-btn-solid">
          <span>Get started free</span>
          <Lineicons icon={ArrowRightStroke} size={16} />
        </Link>
        <Link href="/login" className="landing-btn-outline">
          Sign in to class
        </Link>
      </div>
    </div>
  );
}

export function LandingHero() {
  return (
    <section
      id="top"
      className="relative bg-[var(--surface)] lg:min-h-[calc(100svh-64px)] flex flex-col justify-between lg:block overflow-x-clip"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:min-h-[calc(100svh-64px)] grid grid-cols-1 lg:grid-cols-12 items-center landing-hero-enter">
        <div className="lg:col-span-6 py-12 sm:py-16 lg:py-24 min-w-0">
          <HeroCopy />
        </div>
      </div>
      <HeroPhonePreview />
    </section>
  );
}
