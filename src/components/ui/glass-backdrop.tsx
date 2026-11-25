export function GlassBackdrop() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-8 w-72 h-72 rounded-full bg-[#4DB3E6]/70 blur-2xl z-0"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-8 w-80 h-80 rounded-full bg-[#0F76B0]/45 blur-3xl z-0"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 -left-6 w-64 h-64 rounded-full bg-[#F5B83D]/55 blur-2xl z-0"
      />
      <div
        aria-hidden="true"
        className="landing-hero-glass pointer-events-none absolute inset-0 z-[1]"
      />
    </>
  );
}
