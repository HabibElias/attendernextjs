'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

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
    <div className="md:hidden border-t border-[var(--line)] bg-[var(--surface)] px-6 py-4 flex flex-col gap-4">
      {NAV_LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={onClose}
          className="text-base font-medium text-[var(--ink)] hover:text-[var(--primary)]"
        >
          {link.label}
        </a>
      ))}
      <a
        href="#contact"
        onClick={onClose}
        className="landing-btn-outline text-center"
      >
        Contact us
      </a>
    </div>
  );
}

export function LandingNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="landing-nav">
      <div className="max-w-[1160px] mx-auto px-6 h-[76px] flex items-center justify-between">
        <Link href="#top" className="flex items-center gap-2">
          <Image
            src="/images/landing/logo-blue.png"
            alt="Attender"
            width={140}
            height={38}
            priority
            className="h-[34px] w-auto object-contain"
          />
        </Link>

        <nav
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[var(--ink)]"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[var(--primary)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href="#contact" className="landing-btn-outline">
            Contact us
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden p-2 text-[var(--ink)]"
          aria-label={open ? 'Close Menu' : 'Open Menu'}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <MobileDrawer open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
