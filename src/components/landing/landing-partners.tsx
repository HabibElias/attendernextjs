import Image from 'next/image';

const PARTNERS = [
  'Addis Academy',
  'Blue Nile School',
  'Entoto College',
  'Sheger Institute',
  'Lalibela Prep',
  'Unity University',
];

function PartnerChip({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2.5 border border-[#dfe8ee] rounded-full px-5 py-2.5 bg-white text-[15px] font-heading font-medium text-[var(--ink)] whitespace-nowrap shadow-xs">
      <Image
        src="/images/brand/attender-icon-blue.svg"
        alt=""
        width={18}
        height={18}
        className="w-[18px] h-[18px] object-contain"
      />
      <span>{name}</span>
    </div>
  );
}

export function LandingPartners() {
  const repeatedPartners = [...PARTNERS, ...PARTNERS, ...PARTNERS];

  return (
    <section className="py-6 md:py-10 border-y border-[var(--line)] bg-[var(--paper)] overflow-hidden">
      <div className="max-w-[1160px] mx-auto px-6 text-center mb-6">
        <p className="text-[14px] font-medium text-[var(--muted)]">
          Trusted by 200+ schools and colleges
        </p>
      </div>

      <div className="w-full overflow-hidden">
        <div className="animate-marquee gap-5 flex items-center">
          {repeatedPartners.map((name, index) => (
            <PartnerChip key={`${name}-${index}`} name={name} />
          ))}
        </div>
      </div>
    </section>
  );
}
