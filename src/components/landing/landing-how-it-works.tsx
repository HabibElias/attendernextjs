import Image from 'next/image';

interface StepProps {
  num: string;
  title: string;
  body: string;
}

function StepBlock({ num, title, body }: StepProps) {
  return (
    <div className="py-4">
      <div className="w-10 h-10 rounded-full bg-[var(--primary)] text-white font-heading font-bold text-[16px] flex items-center justify-center mb-3 shadow-xs">
        {num}
      </div>
      <h3 className="font-heading text-[18px] font-semibold text-[var(--ink)] mb-1">
        {title}
      </h3>
      <p className="font-body text-[14px] text-[var(--muted)] leading-relaxed">
        {body}
      </p>
    </div>
  );
}

function LeftSteps() {
  return (
    <div className="flex flex-col gap-6 md:gap-10 justify-center">
      <StepBlock
        num="1"
        title="Check in"
        body="Students tap once in class and are marked present with dynamic verification."
      />
      <StepBlock
        num="2"
        title="Live roster"
        body="Teachers see who is in the room instantly with real-time presence indicators."
      />
    </div>
  );
}

function RightSteps() {
  return (
    <div className="flex flex-col gap-6 md:gap-10 justify-center">
      <StepBlock
        num="3"
        title="Status"
        body="Late, present, and absent statuses are recorded automatically with zero delay."
      />
      <StepBlock
        num="4"
        title="Reports"
        body="Review historical attendance data per student and export compliant reports."
      />
    </div>
  );
}

export function LandingHowItWorks() {
  return (
    <section id="how" className="py-16 md:py-24 bg-[var(--paper)]">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <span className="landing-pill mb-4">How it works</span>
          <h2 className="font-heading text-[32px] md:text-[40px] font-bold text-[var(--ink)] tracking-tight">
            How does Attender work for{' '}
            <span className="text-[var(--primary)]">students</span>?
          </h2>
          <p className="font-body text-[16px] text-[var(--muted)] mt-3">
            Frictionless attendance for classrooms, replacing manual paperwork
            with digital accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px_1fr] gap-10 items-center">
          <LeftSteps />
          <div className="bg-[#EAF3F9] rounded-[36px] p-6 flex justify-center items-center shadow-xs">
            <Image
              src="/images/landing/how-phone.png"
              alt="How Attender works"
              width={360}
              height={440}
              className="w-full h-auto object-contain drop-shadow-md"
            />
          </div>
          <RightSteps />
        </div>
      </div>
    </section>
  );
}
