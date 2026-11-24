import Link from 'next/link';
import { Check } from 'lucide-react';

const FEATURES = [
  'Instant check-in',
  'Live lecture roster',
  'Late & absent tracking',
  'Dynamic fraud protection',
  'Audit-grade CSV reports',
  'Course & section history',
  'Student dashboard',
  'Dedicated support',
];

function PricingFeatures() {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
      {FEATURES.map((feature) => (
        <li
          key={feature}
          className="flex items-center gap-2.5 text-[14px] text-[var(--ink)] font-medium"
        >
          <span className="w-5 h-5 rounded-full bg-[var(--success)] text-white flex items-center justify-center shrink-0">
            <Check className="w-3 h-3 stroke-[3]" />
          </span>
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}

export function LandingPricing() {
  return (
    <section id="pricing" className="py-16 md:py-24">
      <div className="max-w-[1160px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col items-start">
          <span className="landing-pill mb-4">Pricing</span>
          <h2 className="font-heading text-[32px] md:text-[42px] font-bold text-[var(--ink)] leading-tight mb-4">
            How much does{' '}
            <span className="text-[var(--primary)]">Attender</span> cost?
          </h2>
          <p className="font-body text-[16px] text-[var(--muted)] leading-relaxed">
            Accessible for individual instructors, departments, and
            institutions. Get started for free with full core attendance
            features.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-[#dfe8ee] rounded-[28px] p-8 md:p-10 shadow-sm bg-white">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--line)]">
              <div>
                <h3 className="font-heading text-[22px] font-bold text-[var(--ink)]">
                  Complete plan
                </h3>
                <p className="text-[14px] text-[var(--muted)] mt-0.5">
                  Everything you need to manage classroom attendance
                </p>
              </div>
              <span className="landing-pill">Free to start</span>
            </div>

            <PricingFeatures />

            <Link
              href="/signup"
              className="landing-btn-solid w-full text-center justify-center py-3.5 text-[15px]"
            >
              Get started free
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
