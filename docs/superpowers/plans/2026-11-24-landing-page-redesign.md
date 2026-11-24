# Landing Page Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the Attender landing page to match the SaaS mobile & desktop reference design 1:1 using the assets in `public/images/landing/`, maintaining strict compliance with `AGENTS.md` and repository standards.

**Architecture:** Decompose the landing page into modular, self-contained sub-components under `src/components/landing/` where each file is $\le 200$ lines, functions are $\le 60$ lines, and cyclomatic complexity is $\le 10$. The main route `src/app/page.tsx` delegates purely as a composition layer ($\le 60$ lines).

**Architecture Diagram:**

```mermaid
graph TD
    subgraph "src/app/page.tsx (Composition Layer <= 60 lines)"
        Nav[LandingNav]
        Hero[LandingHero]
        Partners[LandingPartners]
        Bento[LandingBentoFeatures]
        How[LandingHowItWorks]
        Pricing[LandingPricing]
        Showcase[LandingShowcaseCta]
        FAQ[LandingFaq]
        Contact[LandingContactBanner]
        Footer[LandingFooter]
    end

    subgraph "Assets (public/images/landing/)"
        A1[hero.png] --> Hero
        A2[feature-*.png] --> Bento
        A3[how-phone.png] --> How
        A4[cta-phones.png] --> Showcase
        A5[logo-blue.png] --> Nav
        A5 --> Footer
    end
```

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Lucide React icons, Vitest.

## Global Constraints
- Maximum handwritten source file size: 200 lines (`eslint max-lines`)
- Maximum route/page file size: 60 lines (`eslint max-lines` for page/route/layout)
- Maximum function size: 60 lines (`eslint max-lines-per-function`)
- Maximum cyclomatic complexity: 10 (`eslint complexity`)
- Maximum function parameters: 4 (`eslint max-params`)
- Images must use `next/image` (`@next/next/no-img-element`)
- All verification commands (`pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm test`) must pass with 0 warnings/errors.

---

### Task 1: CSS & Styling Setup for Marquee and Landing Helpers

**Files:**
- Modify: `src/styles/landing.css`

- [ ] **Step 1: Inspect and update `src/styles/landing.css`**
Add keyframe animations for the continuous partner marquee, pill tags, bento card backgrounds, and accordion transitions, staying strictly within the 200 CSS code line limit.
- [ ] **Step 2: Verify CSS size limits**
Run `node tools/quality/check-sizes.mjs` to confirm CSS code lines $\le 200$.

---

### Task 2: Sticky Header & Navigation (`LandingNav`)

**Files:**
- Modify: `src/components/landing/landing-nav.tsx`

- [ ] **Step 1: Implement `LandingNav` matching inspiration**
Include Attender logo with `next/image` or `Brand`, navigation anchors (`#top`, `#features`, `#how`, `#pricing`, `#faq`), and outline pill button "Contact Us" linking to `#contact`. Add mobile responsive drawer/toggle. Keep file $\le 120$ lines.
- [ ] **Step 2: Typecheck & lint**
Run `pnpm typecheck && pnpm lint`.

---

### Task 3: Hero Section (`LandingHero`)

**Files:**
- Modify: `src/components/landing/landing-hero.tsx`

- [ ] **Step 1: Implement `LandingHero` matching inspiration**
Include left column with pill tag (`● ATTENDANCE APP`), headline with highlighted phrase ("every class"), concise value copy, and pill CTA button ("Download Free" / "Get Started Free"). Right column displays `public/images/landing/hero.png` with optimized Next.js `Image`. Keep file $\le 120$ lines.
- [ ] **Step 2: Typecheck & lint**
Run `pnpm typecheck && pnpm lint`.

---

### Task 4: Partners Marquee (`LandingPartners`)

**Files:**
- Create: `src/components/landing/landing-partners.tsx`

- [ ] **Step 1: Implement `LandingPartners`**
Continuous looping marquee with subtitle "Trusted by 200+ schools and universities" and styled chips with school/college names. Keep file $\le 80$ lines.
- [ ] **Step 2: Typecheck & lint**
Run `pnpm typecheck && pnpm lint`.

---

### Task 5: Bento Features Grid (`LandingBentoFeatures`)

**Files:**
- Create: `src/components/landing/landing-bento-features.tsx`

- [ ] **Step 1: Implement `LandingBentoFeatures`**
Section badge `FEATURES` and headline "Features that help students and schools". Render the 2x2 bento grid matching the inspiration cards:
- Card 1: Check-in preview on left, text on right (`feature-checkin.png`)
- Card 2: Roster preview on top, text below (`feature-roster.png`)
- Card 3: Text above, live status preview on bottom (`feature-status.png`)
- Card 4: Text on left, reports preview on right (`feature-reports.png`)
Keep file $\le 160$ lines.
- [ ] **Step 2: Typecheck & lint**
Run `pnpm typecheck && pnpm lint`.

---

### Task 6: How It Works 3-Column Section (`LandingHowItWorks`)

**Files:**
- Create: `src/components/landing/landing-how-it-works.tsx`

- [ ] **Step 1: Implement `LandingHowItWorks`**
Section badge `HOW IT WORKS` and headline "How does Attender work for students?".
Symmetrical 3-column layout:
- Left: Step 1 (Check in) and Step 2 (Live roster) with numbered icons
- Center: Mobile phone preview inside soft rounded container (`how-phone.png`)
- Right: Step 3 (Status) and Step 4 (Reports) with numbered icons
Keep file $\le 140$ lines.
- [ ] **Step 2: Typecheck & lint**
Run `pnpm typecheck && pnpm lint`.

---

### Task 7: Pricing Section (`LandingPricing`)

**Files:**
- Create: `src/components/landing/landing-pricing.tsx`

- [ ] **Step 1: Implement `LandingPricing`**
Left side: Badge `PRICING`, headline "How much does Attender cost?", descriptive subtext.
Right side: Card with "Complete Plan", "Free to start" badge, 2-column checklist with emerald check icons, and full-width CTA button. Keep file $\le 120$ lines.
- [ ] **Step 2: Typecheck & lint**
Run `pnpm typecheck && pnpm lint`.

---

### Task 8: App Showcase CTA Banner (`LandingShowcaseCta`)

**Files:**
- Create: `src/components/landing/landing-showcase-cta.tsx`

- [ ] **Step 1: Implement `LandingShowcaseCta`**
Centered headline "Ready to make attendance simple?", subtitle, pill CTA button ("Download Free"), and `cta-phones.png` fanned-out perspective image. Keep file $\le 80$ lines.
- [ ] **Step 2: Typecheck & lint**
Run `pnpm typecheck && pnpm lint`.

---

### Task 9: FAQ Accordion Section (`LandingFaq`)

**Files:**
- Create: `src/components/landing/landing-faq.tsx`

- [ ] **Step 1: Implement `LandingFaq`**
Left column: "FAQs", explanatory text, "Contact Us" pill button.
Right column: Accessible accordion with `<details>`/`<summary>` or state toggle with downward chevron icon for 5 common questions. Keep file $\le 130$ lines.
- [ ] **Step 2: Typecheck & lint**
Run `pnpm typecheck && pnpm lint`.

---

### Task 10: Contact Banner & Comprehensive Footer (`LandingContactBanner` & `LandingFooter`)

**Files:**
- Create: `src/components/landing/landing-contact-banner.tsx`
- Modify: `src/components/landing/landing-footer.tsx`

- [ ] **Step 1: Implement `LandingContactBanner`**
Soft rounded card with "Contact us to partner or get help" on left, and "Contact us" pill button on right. Keep $\le 60$ lines.
- [ ] **Step 2: Refactor `LandingFooter`**
Brand logo (`logo-blue.png`), tagline "Every student, accounted for.", menu links, contact information, social links, and bottom copyright & privacy links. Keep $\le 100$ lines.
- [ ] **Step 3: Typecheck & lint**
Run `pnpm typecheck && pnpm lint`.

---

### Task 11: Route Composition in `src/app/page.tsx`

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Compose all landing sections in `src/app/page.tsx`**
Import and assemble in exact order:
`LandingNav`, `LandingHero`, `LandingPartners`, `LandingBentoFeatures`, `LandingHowItWorks`, `LandingPricing`, `LandingShowcaseCta`, `LandingFaq`, `LandingContactBanner`, `LandingFooter`.
Ensure file line count is $\le 60$ lines.
- [ ] **Step 2: Typecheck & lint**
Run `pnpm typecheck && pnpm lint`.

---

### Task 12: End-to-End Verification Gate

**Files:**
- All touched files

- [ ] **Step 1: Run format check**
`pnpm format` / `pnpm format:check`
- [ ] **Step 2: Run typecheck**
`pnpm typecheck`
- [ ] **Step 3: Run lint & size checks**
`pnpm lint`
- [ ] **Step 4: Run test suite**
`pnpm test`
- [ ] **Step 5: Run full check**
`pnpm check`
