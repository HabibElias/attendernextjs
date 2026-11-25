'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Lineicons } from '@lineiconshq/react-lineicons';
import {
  Envelope1Stroke,
  MenuHamburger1Stroke,
  XmarkStroke,
} from '@lineiconshq/free-icons';
import { Brand } from '@/components/ui/brand';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const NAV_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

function MobileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="md:hidden pointer-events-auto relative isolate overflow-hidden landing-nav-shell mt-2.5 max-w-[1160px] mx-auto rounded-3xl px-5 py-5 flex flex-col gap-2.5">
      <span
        aria-hidden="true"
        className="landing-nav-island backdrop-blur-md pointer-events-none absolute inset-0 -z-10 rounded-3xl"
      />
      {NAV_LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={onClose}
          className="min-h-[44px] flex items-center text-[15px] font-medium text-[var(--ink)] hover:text-[var(--headline-accent)] transition-colors px-2"
        >
          {link.label}
        </a>
      ))}
      <div className="pt-2 flex flex-col gap-2.5">
        <Link
          href="/login"
          onClick={onClose}
          className="landing-btn-outline w-full"
        >
          Sign in
        </Link>
        <a
          href="#contact"
          onClick={onClose}
          className="landing-btn-solid w-full"
        >
          <Lineicons icon={Envelope1Stroke} size={16} />
          <span>Contact us</span>
        </a>
      </div>
    </div>
  );
}

function DesktopActions() {
  return (
    <div className="hidden md:flex items-center gap-2.5">
      <Link
        href="/login"
        className="text-[14px] font-semibold text-[var(--ink)] hover:text-[var(--headline-accent)] px-3 py-2 transition-colors duration-150"
      >
        Sign in
      </Link>
      <a href="#contact" className="landing-btn-outline min-h-[40px] py-2">
        <Lineicons
          icon={Envelope1Stroke}
          size={15}
          className="text-[var(--headline-accent)]"
        />
        <span>Contact us</span>
      </a>
      <ThemeToggle />
    </div>
  );
}

export function LandingNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-3 sm:top-4 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="pointer-events-auto relative isolate overflow-hidden landing-nav-shell max-w-[1160px] mx-auto rounded-full px-4 sm:px-6 h-[64px] flex items-center justify-between gap-4">
        <span
          aria-hidden="true"
          className="landing-nav-island backdrop-blur-md pointer-events-none absolute inset-0 -z-10 rounded-full"
        />
        <Brand variant="horizontal" priority />

        <nav
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[var(--ink)]"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[var(--ink)] hover:text-[var(--headline-accent)] transition-colors duration-150 py-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <DesktopActions />

        <div className="md:hidden flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shrink-0"
            aria-expanded={open}
            aria-label={open ? 'Close Menu' : 'Open Menu'}
          >
            <Lineicons
              icon={open ? XmarkStroke : MenuHamburger1Stroke}
              size={18}
            />
          </button>
        </div>
      </div>
      <MobileDrawer open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
