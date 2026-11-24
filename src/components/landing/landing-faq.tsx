'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ_ITEMS = [
  {
    question: 'Is Attender free to use?',
    answer:
      'Yes! You can start for free with core classroom attendance tracking, real-time rosters, and exportable reports.',
  },
  {
    question: 'How do students check into class?',
    answer:
      'Students open Attender in class and tap to verify or scan the dynamic projected code. Their status is recorded in under 3 seconds.',
  },
  {
    question: 'Can teachers see who is in class live?',
    answer:
      'Yes. The lecture roster updates immediately with verified student names and a live present/late headcount.',
  },
  {
    question: 'Does it work across mobile and desktop devices?',
    answer:
      'Yes. Attender works smoothly across mobile Safari, Chrome, tablets, and desktop browsers without mandatory heavy downloads.',
  },
  {
    question: 'How does fraud prevention work?',
    answer:
      'Dynamic time-bounded tokens and cryptographic codes ensure attendance cannot be faked via screenshots or proxy check-ins.',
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
    <div className="border-b border-[#e1e9ee] py-5">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between text-left gap-4 font-heading text-[16px] md:text-[18px] font-semibold text-[var(--ink)] hover:text-[var(--primary)] transition-colors cursor-pointer"
        aria-expanded={isOpen}
      >
        <span>{item.question}</span>
        <span
          className={`w-7 h-7 rounded-full border border-[var(--line)] flex items-center justify-center shrink-0 transition-transform duration-200 ${
            isOpen
              ? 'rotate-180 bg-[var(--primary-subtle)] text-[var(--primary)]'
              : 'text-[var(--muted)]'
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </span>
      </button>

      {isOpen && (
        <p className="mt-3 font-body text-[15px] text-[var(--muted)] leading-relaxed pr-8">
          {item.answer}
        </p>
      )}
    </div>
  );
}

export function LandingFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="max-w-[1160px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 flex flex-col items-start">
          <h2 className="font-heading text-[32px] md:text-[42px] font-bold text-[var(--ink)] mb-3">
            FAQs
          </h2>
          <p className="font-body text-[16px] text-[var(--muted)] leading-relaxed mb-6">
            Frequently asked questions about classroom attendance and system
            features.
          </p>
          <a href="#contact" className="landing-btn-outline">
            Contact us
          </a>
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
      </div>
    </section>
  );
}
