import Image from 'next/image';

function CardOne() {
  return (
    <div className="landing-card p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center">
      <div className="w-full md:w-1/2 shrink-0">
        <Image
          src="/images/landing/feature-checkin.png"
          alt="Check in in seconds"
          width={380}
          height={320}
          className="w-full h-auto rounded-2xl object-cover"
        />
      </div>
      <div>
        <h3 className="font-heading text-[22px] font-semibold text-[var(--ink)] mb-2">
          Check in in seconds
        </h3>
        <p className="font-body text-[15px] text-[var(--muted)] leading-relaxed">
          One tap in class, with an instant confirmation and zero roll-call
          paperwork.
        </p>
      </div>
    </div>
  );
}

function CardTwo() {
  return (
    <div className="landing-card p-6 md:p-8 flex flex-col gap-5 justify-between">
      <div className="w-full">
        <Image
          src="/images/landing/feature-roster.png"
          alt="See who is in class"
          width={400}
          height={240}
          className="w-full h-auto rounded-2xl object-cover"
        />
      </div>
      <div>
        <h3 className="font-heading text-[22px] font-semibold text-[var(--ink)] mb-2">
          See who is in class
        </h3>
        <p className="font-body text-[15px] text-[var(--muted)] leading-relaxed">
          A live roster with an updated present count for every classroom
          session.
        </p>
      </div>
    </div>
  );
}

function CardThree() {
  return (
    <div className="landing-card p-6 md:p-8 flex flex-col gap-5 justify-between">
      <div>
        <h3 className="font-heading text-[22px] font-semibold text-[var(--ink)] mb-2">
          Clear status for everyone
        </h3>
        <p className="font-body text-[15px] text-[var(--muted)] leading-relaxed">
          Present, late, or absent, recorded automatically with dynamic fraud
          prevention.
        </p>
      </div>
      <div className="w-full">
        <Image
          src="/images/landing/feature-status.png"
          alt="Clear status for everyone"
          width={400}
          height={240}
          className="w-full h-auto rounded-2xl object-cover"
        />
      </div>
    </div>
  );
}

function CardFour() {
  return (
    <div className="landing-card p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center">
      <div className="order-2 md:order-1">
        <h3 className="font-heading text-[22px] font-semibold text-[var(--ink)] mb-2">
          Attendance you can trust
        </h3>
        <p className="font-body text-[15px] text-[var(--muted)] leading-relaxed">
          Weekly and monthly attendance reports per class and student with CSV
          exports.
        </p>
      </div>
      <div className="w-full md:w-1/2 shrink-0 order-1 md:order-2">
        <Image
          src="/images/landing/feature-reports.png"
          alt="Attendance reports"
          width={380}
          height={320}
          className="w-full h-auto rounded-2xl object-cover"
        />
      </div>
    </div>
  );
}

export function LandingBentoFeatures() {
  return (
    <section id="features" className="py-16 md:py-24">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="text-center max-w-[680px] mx-auto mb-12">
          <span className="landing-pill mb-4">Features</span>
          <h2 className="font-heading text-[32px] md:text-[40px] font-bold text-[var(--ink)] tracking-tight">
            Features that help{' '}
            <span className="text-[var(--primary)]">students</span> and{' '}
            <span className="text-[var(--primary)]">schools</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CardOne />
          <CardTwo />
          <CardThree />
          <CardFour />
        </div>
      </div>
    </section>
  );
}
