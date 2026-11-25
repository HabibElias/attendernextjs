import type { Metadata } from 'next';
import { LandingNav } from '@/components/landing/landing-nav';
import { LandingHero } from '@/components/landing/landing-hero';
import { LandingPartners } from '@/components/landing/landing-partners';
import { LandingBentoFeatures } from '@/components/landing/landing-bento-features';
import { LandingHowItWorks } from '@/components/landing/landing-how-it-works';
import { LandingPricing } from '@/components/landing/landing-pricing';
import { LandingShowcaseCta } from '@/components/landing/landing-showcase-cta';
import { LandingFaq } from '@/components/landing/landing-faq';
import { LandingContactBanner } from '@/components/landing/landing-contact-banner';
import { LandingFooter } from '@/components/landing/landing-footer';

export const metadata: Metadata = {
  title: 'Attender — Every student, accounted for',
  description:
    'Check in fast, every class. Dynamic QR verification, live lecture rosters, and automated attendance reports.',
};

export default function HomePage() {
  return (
    <div className="landing-shell">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--primary)] focus:text-white"
      >
        Skip to content
      </a>
      <LandingNav />
      <main id="main-content">
        <LandingHero />
        <LandingPartners />
        <LandingBentoFeatures />
        <LandingHowItWorks />
        <LandingPricing />
        <LandingShowcaseCta />
        <LandingFaq />
        <LandingContactBanner />
      </main>
      <LandingFooter />
    </div>
  );
}
