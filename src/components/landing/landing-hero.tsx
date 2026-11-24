import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

function HeroCopy() {
  return (
    <div className="flex flex-col items-start">
      <span className="landing-pill mb-6">
        <span className="w-2 h-2 rounded-full bg-[var(--primary)] inline-block" />
        Attendance app
      </span>

      <h1 className="font-heading text-[44px] md:text-[56px] font-bold leading-[1.08] text-[var(--ink)] tracking-tight mb-5">
        Check in fast,{' '}
        <span className="text-[var(--primary)]">every class</span>
      </h1>

      <p className="font-body text-[16px] md:text-[18px] text-[var(--muted)] leading-relaxed max-w-[440px] mb-8">
        Attender marks students present for the classes they are meant to
        attend. No roll call, no paper sheets.
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <Link href="/signup" className="landing-btn-solid">
          <span>Download free</span>
          <ArrowDown className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="flex justify-center items-center relative">
      <div className="w-full max-w-[500px]">
        <Image
          src="/images/landing/hero.png"
          alt="Attender App on mobile"
          width={500}
          height={520}
          priority
          className="w-full h-auto object-contain drop-shadow-sm"
        />
      </div>
    </div>
  );
}

export function LandingHero() {
  return (
    <section id="top" className="py-12 md:py-20">
      <div className="max-w-[1160px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <HeroCopy />
        <HeroVisual />
      </div>
    </section>
  );
}
