import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

export function LandingShowcaseCta() {
  return (
    <section className="py-16 md:py-24 text-center bg-[var(--paper)] border-y border-[var(--line)] overflow-hidden">
      <div className="max-w-[1160px] mx-auto px-6">
        <h2 className="font-heading text-[32px] md:text-[44px] font-bold text-[var(--ink)] tracking-tight mb-3">
          Ready to make attendance{' '}
          <span className="text-[var(--primary)]">simple</span>?
        </h2>
        <p className="font-body text-[16px] md:text-[18px] text-[var(--muted)] max-w-[540px] mx-auto mb-8">
          Help your school record accurate attendance in seconds, starting
          today.
        </p>

        <div className="flex justify-center mb-12">
          <Link href="/signup" className="landing-btn-solid">
            <span>Download free</span>
            <ArrowDown className="w-4 h-4" />
          </Link>
        </div>

        <div className="max-w-[920px] mx-auto">
          <Image
            src="/images/landing/cta-phones.png"
            alt="Attender App on multiple devices"
            width={920}
            height={460}
            className="w-full h-auto object-contain mx-auto drop-shadow-md"
          />
        </div>
      </div>
    </section>
  );
}
