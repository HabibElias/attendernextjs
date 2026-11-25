'use client';

import { useState } from 'react';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { ChevronDownStroke } from '@lineiconshq/free-icons';
import { ScrollReveal } from './scroll-reveal';

const FAQ_ITEMS = [
  {
    question: 'Is Attender free to use?',
    answer:
      'Yes. Teachers and students can start free with live QR check-in, real-time rosters, and CSV attendance exports.',
  },
  {
    question: 'How do students check into class?',
    answer:
      'Students scan the projected classroom QR code or type the 6-digit session backup token. Check-in completes in under three seconds.',
  },
  {
    question: 'Can teachers see who is in class live?',
    answer:
      'Yes. The live session roster updates immediately as students check in, displaying present, late, and absent counts.',
  },
  {
    question: 'Does it work on mobile and desktop browsers?',
    answer:
      'Yes. Attender runs smoothly on mobile Safari, Chrome, tablets, and desktop displays down to 360px viewports without heavy installs.',
  },
  {
    question: 'How does Attender prevent proxy check-ins?',
    answer:
      'Sessions use rotating, time-bounded verification codes and duplicate-entry checks so expired screenshots cannot be reused.',
  },
];

function FaqItem({
  item,
  isOpen,
  onToggle,
}: {
  item: (typeof FAQ_ITEMS)[number];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-[var(--line)] py-5 sm:py-6">
      <button
        type="button"
        onClick={onToggle}
        className="w-full min-h-[44px] flex items-center justify-between text-left gap-4 font-heading text-[16px] md:text-[18px] font-semibold text-[var(--ink)] hover:text-[var(--primary)] transition-colors cursor-pointer"
        aria-expanded={isOpen}
      >
        <span>{item.question}</span>
        <span
          className={`w-8 h-8 rounded-full border border-[var(--line)] flex items-center justify-center shrink-0 transition-transform duration-200 ${
            isOpen
              ? 'rotate-180 bg-[var(--primary-subtle)] text-[var(--primary)] border-[var(--primary)]'
              : 'text-[var(--muted)]'
          }`}
        >
          <Lineicons icon={ChevronDownStroke} size={15} />
        </span>
      </button>

      {isOpen && (
        <p className="mt-3.5 font-body text-[15px] text-[var(--muted)] leading-[1.65] pr-10">
          {item.answer}
        </p>
      )}
    </div>
  );
}

export function LandingFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 md:py-24 bg-[var(--surface)]">
      <ScrollReveal className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 flex flex-col items-start">
          <h2 className="font-heading text-[34px] md:text-[42px] font-bold text-[var(--ink)] tracking-[-0.02em] mb-5">
            FAQ<span className="text-[var(--headline-accent)]">s</span>
          </h2>
          <p className="font-body text-[16px] text-[var(--muted)] leading-[1.7] mb-4 max-w-[38ch]">
            Common questions about classroom sessions, student verification, and
            attendance exports.
          </p>
        </div>

        <div className="lg:col-span-7">
          {FAQ_ITEMS.map((item, idx) => (
            <FaqItem
              key={item.question}
              item={item}
              isOpen={openIdx === idx}
              onToggle={() => setOpenIdx(openIdx === idx ? null : idx)}
            />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
