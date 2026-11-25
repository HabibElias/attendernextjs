import { Lineicons } from '@lineiconshq/react-lineicons';
import type { LineiconsProps } from '@lineiconshq/react-lineicons';
import {
  Bolt2Stroke,
  Book1Stroke,
  Buildings1Stroke,
  CompassDrafting2Stroke,
  Globe1Stroke,
  GraduationCap1Stroke,
  Layers1Stroke,
  MonitorCodeStroke,
  Shield2CheckStroke,
  Trophy1Stroke,
} from '@lineiconshq/free-icons';

import { ScrollReveal } from './scroll-reveal';

interface PartnerItem {
  name: string;
  icon: LineiconsProps['icon'];
  tone: string;
}

const ROW_ONE: PartnerItem[] = [
  {
    name: 'Addis Academy',
    icon: GraduationCap1Stroke,
    tone: 'text-[var(--primary)]',
  },
  {
    name: 'Blue Nile School',
    icon: Book1Stroke,
    tone: 'text-[var(--success)]',
  },
  {
    name: 'Entoto College',
    icon: CompassDrafting2Stroke,
    tone: 'text-[var(--ink)]',
  },
  {
    name: 'Sheger Institute',
    icon: Buildings1Stroke,
    tone: 'text-[var(--primary)]',
  },
  { name: 'Lalibela Prep', icon: Trophy1Stroke, tone: 'text-[var(--warning)]' },
];

const ROW_TWO: PartnerItem[] = [
  {
    name: 'Unity University',
    icon: Shield2CheckStroke,
    tone: 'text-[var(--success)]',
  },
  {
    name: 'Awassa Science',
    icon: MonitorCodeStroke,
    tone: 'text-[var(--primary)]',
  },
  { name: 'Axum Polytechnic', icon: Layers1Stroke, tone: 'text-[var(--ink)]' },
  {
    name: 'Haramaya Prep',
    icon: Globe1Stroke,
    tone: 'text-[var(--secondary)]',
  },
  { name: 'Gondar Tech', icon: Bolt2Stroke, tone: 'text-[var(--primary)]' },
];

function PartnerChip({ item }: { item: PartnerItem }) {
  return (
    <div className="flex items-center gap-2.5 border border-[var(--line)] rounded-full px-4 py-2 bg-[var(--surface)] text-[14px] font-heading font-medium text-[var(--ink)] whitespace-nowrap shadow-2xs">
      <span className="w-6 h-6 rounded-full bg-[var(--primary-subtle)] flex items-center justify-center shrink-0">
        <Lineicons icon={item.icon} size={14} className={item.tone} />
      </span>
      <span>{item.name}</span>
    </div>
  );
}

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: PartnerItem[];
  reverse?: boolean;
}) {
  const repeated = [...items, ...items, ...items];
  const animClass = reverse ? 'animate-marquee-reverse' : 'animate-marquee';

  return (
    <div className="w-full min-w-0 overflow-hidden">
      <div className={`${animClass} gap-4 flex items-center py-1`}>
        {repeated.map((item, idx) => (
          <PartnerChip key={`${item.name}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export function LandingPartners() {
  return (
    <section className="py-10 md:py-14 bg-[var(--surface)] overflow-hidden">
      <ScrollReveal>
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 text-center mb-6">
          <p className="text-[14px] font-medium text-[var(--muted)]">
            Trusted by 200+ schools and universities
          </p>
        </div>

        <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 landing-marquee-mask flex flex-col gap-3 min-w-0 overflow-hidden">
          <MarqueeRow items={ROW_ONE} />
          <MarqueeRow items={ROW_TWO} reverse />
        </div>
      </ScrollReveal>
    </section>
  );
}
