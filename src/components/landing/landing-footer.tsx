import Link from 'next/link';

function ProductColumn() {
  return (
    <div>
      <h4 className="font-heading font-semibold text-[var(--ink)] mb-3">
        Product
      </h4>
      <ul className="flex flex-col gap-2 text-[var(--muted)]">
        <li>
          <a href="#features" className="hover:text-[var(--primary)]">
            Features
          </a>
        </li>
        <li>
          <a href="#how" className="hover:text-[var(--primary)]">
            How it works
          </a>
        </li>
        <li>
          <a href="#pricing" className="hover:text-[var(--primary)]">
            Pricing
          </a>
        </li>
        <li>
          <a href="#faq" className="hover:text-[var(--primary)]">
            FAQ
          </a>
        </li>
      </ul>
    </div>
  );
}

function PortalsColumn() {
  return (
    <div>
      <h4 className="font-heading font-semibold text-[var(--ink)] mb-3">
        Portals
      </h4>
      <ul className="flex flex-col gap-2 text-[var(--muted)]">
        <li>
          <Link href="/login" className="hover:text-[var(--primary)]">
            Sign In
          </Link>
        </li>
        <li>
          <Link href="/signup" className="hover:text-[var(--primary)]">
            Instructor Sign Up
          </Link>
        </li>
        <li>
          <Link href="/scan" className="hover:text-[var(--primary)]">
            Student Scanner
          </Link>
        </li>
      </ul>
    </div>
  );
}

function ContactColumn() {
  return (
    <div>
      <h4 className="font-heading font-semibold text-[var(--ink)] mb-3">
        Contact
      </h4>
      <p className="text-[var(--muted)] mb-1">hello@attender.app</p>
      <p className="text-[var(--muted)] text-xs">Mon – Fri, 9am – 5pm</p>
    </div>
  );
}

export function LandingFooter() {
  return (
    <footer className="landing-footer">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-12 pb-12 border-b border-[var(--line)]">
          <div className="max-w-[320px]">
            <h3 className="font-heading font-bold text-[22px] text-[var(--primary)] mb-2">
              Attender
            </h3>
            <p className="text-[14px] text-[var(--muted)] leading-relaxed">
              Every student, accounted for. Precision classroom attendance
              management.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-[14px]">
            <ProductColumn />
            <PortalsColumn />
            <ContactColumn />
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[var(--muted)]">
          <p>
            © {new Date().getFullYear()} Attender System. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-[var(--primary)]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[var(--primary)]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
