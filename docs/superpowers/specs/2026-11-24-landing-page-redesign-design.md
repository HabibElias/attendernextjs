# Landing Page Redesign Design Spec

## Overview
Redesign the Attender landing page (`src/app/page.tsx`) to match the provided high-converting, polished SaaS mobile & desktop reference design 1:1, using the assets from `C:\Users\owner\Desktop\Attender_Landing_Page` (now staged in `public/images/landing/`).

## Inspiration Layout Architecture
The reference layout features 10 distinct sections in vertical order:
1. **Header / Sticky Navigation**:
   - Left: Attender brand logo (`/images/landing/logo-blue.png` / `Brand`)
   - Center: Anchor navigation links (Home `#top`, Features `#features`, How it Works `#how`, Pricing `#pricing`, FAQ `#faq`)
   - Right: "Contact Us" pill-outline action button linking to `#contact` / support mail.
2. **Hero Section (`#top`)**:
   - Left column:
     - Badge chip: `● ATTENDANCE APP`
     - Heading: `Check in fast, every class` (with accent colored `every class`)
     - Subtitle: `Attender marks students present for the classes they are meant to attend. No roll call, no paper sheets.`
     - CTA Button: Pill button with download/arrow icon: `Download Free` linking to `/signup`
   - Right column:
     - Hero app visual: `hero.png` showcasing the phone mockup with floating check-in / check-out status pills against a soft rounded background.
3. **Partner / Institution Marquee**:
   - Subtitle: `Trusted by 200+ schools and universities`
   - Continuous horizontal CSS marquee ribbon of university partner chips (`Addis Academy`, `Blue Nile School`, `Entoto College`, `Sheger Institute`, `Lalibela Prep`, `Unity University`).
4. **Bento Features Grid (`#features`)**:
   - Pill tag: `FEATURES`
   - Heading: `Features that help students and schools`
   - 2x2 Bento grid matching inspiration asymmetry:
     - Card 1: `feature-checkin.png` on left, headline "Check in in seconds" + body on right
     - Card 2: `feature-roster.png` on top, headline "See who is in class" + body below
     - Card 3: Headline "Clear status for everyone" + body above, `feature-status.png` on bottom
     - Card 4: Headline "Attendance you can trust" + body on left, `feature-reports.png` on right
5. **How It Works (`#how`)**:
   - Pill tag: `HOW IT WORKS`
   - Heading: `How does Attender work for students?`
   - 3-Column Layout:
     - Left column: Step 1 (Check in) & Step 2 (Live roster)
     - Center column: Highlighted mobile mockup container with `how-phone.png`
     - Right column: Step 3 (Status) & Step 4 (Reports)
6. **Transparent Pricing (`#pricing`)**:
   - Left column: Pill tag `PRICING`, Heading `How much does Attender cost?`, subtext
   - Right column: Clean pricing card with "Complete Plan", "Free to start" badge, 2-column checklist with emerald checkmarks, and full-width CTA button.
7. **App Showcase CTA Banner**:
   - Centered headline: `Ready to make attendance simple?`
   - Subtitle: `Help your school take attendance faster, starting today.`
   - Pill CTA button: `Download Free`
   - Mockup image: `cta-phones.png` featuring the multi-phone fan-out perspective.
8. **FAQs (`#faq`)**:
   - Left column: "FAQs", explanatory subtitle, and "Contact Us" pill button
   - Right column: Interactive accessible accordion list with expandable items and smooth indicators.
9. **Contact Callout Box (`#contact`)**:
   - Soft rounded container with heading "Contact us to partner or get help" on left, and "Contact us" pill button on right.
10. **Footer**:
    - Left column: Logo + "Every student, accounted for."
    - Center/Right columns: Menus (Features, How it works, Pricing, FAQ), Contact details (`hello@attender.app`), Social links, and legal copyright bar.

## Constraints & Rules
- Adhere strictly to `AGENTS.md`:
  - Handwritten source files <= 200 lines
  - Page / route files <= 60 lines
  - Functions <= 60 lines, cyclomatic complexity <= 10
  - Mobile responsiveness down to 360px viewport width
  - Theme tokens from `tokens.css` (primary `#0F76B0`, ink `#072B4A`, paper `#F5F7F2`, line `#D9E4EC`)
- Verification: `pnpm check` (`pnpm typecheck && pnpm lint && pnpm format:check && pnpm test`) must pass with zero errors.
