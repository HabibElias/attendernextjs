export function LandingContactBanner() {
  return (
    <section id="contact" className="pb-16 md:pb-24">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="bg-[var(--paper)] border border-[var(--line)] rounded-[32px] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-[560px]">
            <h2 className="font-heading text-[28px] md:text-[34px] font-bold text-[var(--ink)] leading-snug">
              Contact us to{' '}
              <span className="text-[var(--primary)]">partner</span> or get
              dedicated onboarding
            </h2>
            <p className="font-body text-[15px] text-[var(--muted)] mt-2">
              Our engineering team is ready to assist your institution with
              setup and integrations.
            </p>
          </div>

          <a
            href="mailto:hello@attender.app"
            className="landing-btn-solid whitespace-nowrap"
          >
            Contact us
          </a>
        </div>
      </div>
    </section>
  );
}
