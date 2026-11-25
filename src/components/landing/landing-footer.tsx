import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ArrowAngularTopRightStroke } from '@lineiconshq/free-icons';
import { Brand } from '@/components/ui/brand';

function FooterLink({
  href,
  label,
  isRoute = false,
}: {
  href: string;
  label: string;
  isRoute?: boolean;
}) {
  const className =
    'group inline-flex items-center gap-1.5 py-1.5 text-[14px] text-[#DCEEF9] hover:text-[var(--accent-bright)] transition-colors duration-150';
  const content = (
    <>
      <span>{label}</span>
      <Lineicons
        icon={ArrowAngularTopRightStroke}
        size={13}
        className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150"
      />
    </>
  );

  if (isRoute) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {content}
    </a>
  );
}

function MenusColumn() {
  return (
    <div>
      <h4 className="font-heading text-[14px] font-semibold text-white mb-3">
        Menus
      </h4>
      <ul className="flex flex-col gap-1">
        <li>
          <FooterLink href="#features" label="Features" />
        </li>
        <li>
          <FooterLink href="#how" label="How it works" />
        </li>
        <li>
          <FooterLink href="#pricing" label="Pricing" />
        </li>
        <li>
          <FooterLink href="#faq" label="FAQ" />
        </li>
      </ul>
    </div>
  );
}

function PortalsColumn() {
  return (
    <div>
      <h4 className="font-heading text-[14px] font-semibold text-white mb-3">
        Portals
      </h4>
      <ul className="flex flex-col gap-1">
        <li>
          <FooterLink href="/login" label="Sign in" isRoute />
        </li>
        <li>
          <FooterLink href="/signup" label="Create account" isRoute />
        </li>
        <li>
          <FooterLink href="/onboarding" label="Role onboarding" isRoute />
        </li>
      </ul>
    </div>
  );
}

function ContactColumn() {
  return (
    <div>
      <h4 className="font-heading text-[14px] font-semibold text-white mb-3">
        Contact
      </h4>
      <ul className="flex flex-col gap-1">
        <li>
          <FooterLink
            href="mailto:hello@attender.app"
            label="hello@attender.app"
          />
        </li>
        <li className="py-1.5 text-[13px] text-[#DCEEF9]">
          Mon – Fri, 9:00 AM – 5:00 PM
        </li>
      </ul>
    </div>
  );
}

export function LandingFooter() {
  return (
    <footer className="bg-[var(--surface)] px-4 sm:px-6 pt-4 pb-8 sm:pb-12 mt-auto">
      <div className="max-w-[1160px] mx-auto rounded-[28px] sm:rounded-[32px] bg-[var(--landing-navy)] text-white border border-white/15 shadow-[0_24px_54px_-16px_rgba(16,99,158,0.32)] p-8 sm:p-11 lg:p-12">
        <div className="flex flex-col md:flex-row justify-between gap-10 pb-10 border-b border-white/15">
          <div className="max-w-[300px]">
            <Brand variant="horizontal" theme="white" />
            <p className="text-[14px] text-[#DCEEF9] leading-relaxed mt-3.5">
              Every student, accounted for. Precision classroom attendance for
              modern schools.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
            <ContactColumn />
            <MenusColumn />
            <PortalsColumn />
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#DCEEF9]">
          <p>© 2026 Attender. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <FooterLink href="#top" label="Back to top" />
            <FooterLink href="mailto:hello@attender.app" label="Support" />
          </div>
        </div>
      </div>
    </footer>
  );
}
