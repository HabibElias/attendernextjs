---
name: Attender
description: Official design system for the Attender classroom attendance application based on the 2026 Brand Guidelines.
colors:
  primary: "#0F76B0"
  primary-hover: "#0C5E8C"
  primary-subtle: "#EBF5FA"
  secondary: "#4DB3E6"
  tertiary: "#072B4A"
  neutral-bg: "#F6F8FB"
  neutral-surface: "#FFFFFF"
  neutral-ink: "#072B4A"
  neutral-muted: "#54718C"
  neutral-line: "#D9E4EC"
  neutral-line-strong: "#B8CCD9"
  success: "#2DBE8C"
  success-subtle: "#EDF9F4"
  warning: "#F5B83D"
  warning-subtle: "#FEF8EC"
  danger: "#EF5B5B"
  danger-subtle: "#FDF1F1"
typography:
  heading1:
    fontFamily: "Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  heading2:
    fontFamily: "Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  subheading:
    fontFamily: "Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Poppins, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "18px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
    height: "44px"
  input-field:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.neutral-ink}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
    height: "44px"
  card-surface:
    backgroundColor: "{colors.neutral-surface}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: Attender

## 1. Overview & Creative North Star

**Creative North Star: "The Academic Precision Instrument"**

Attender eliminates chaotic roll-call spreadsheets and slow paper sheets with authoritative, modern, and instantaneous classroom attendance management. The interface unites high-density operational views for teachers (schedules, rosters, active session codes, live verified lists) with instantaneous mobile clarity for students (QR scan, session code entry, immediate verification badge).

The aesthetic is built directly on the **2026 Attender Brand Guidelines**:
- **Attender Blue (`#0F76B0`)**: Confident, focused, and trustworthy academic anchor.
- **Deep Navy (`#072B4A`)**: Authoritative institutional typography and structural contrast.
- **Ice Neutral (`#F6F8FB`)**: Crisp, cool-tinted light canvas harmonizing with Deep Navy and Attender Blue.
- **Sky Blue (`#4DB3E6`)**: Vibrant accent for secondary highlights and interactive cues.
- **Semantic Signals**: Present Green (`#2DBE8C`), Late Amber (`#F5B83D`), and Absent Coral (`#EF5B5B`).

## 2. Colors & Palette Architecture

### Brand Primary & Secondary
- **Attender Blue** (`#0F76B0`, RGB 15,118,176): Primary calls to action, active navigation, focused outlines, and brand marks.
- **Attender Blue Hover** (`#0C5E8C`): Active hover and pressed states.
- **Attender Blue Subtle** (`#EBF5FA`): Soft selection tint, table highlight rows, and active badge backgrounds.
- **Sky Blue** (`#4DB3E6`, RGB 77,179,230): Secondary accents, progress rings, and illustration accents.
- **Deep Navy** (`#072B4A`, RGB 7,43,74): Tertiary brand anchor, header text, high-contrast dark surfaces, and auth headers.
- **Deep Ocean Navy** (`#0B4A78`, RGB 11,74,120 / `--landing-navy`): Lighter dark surface from the `primary.tonalRamp` used for landing page showcase containers, bento cards, pricing card, contact banner, and footer. Pair with `#FFFFFF` headings, `#DCEEF9` secondary body copy, `#4DB3E6` highlights, and `rgba(255, 255, 255, 0.14–0.25)` borders while leaving `--paper` (`#F6F8FB`) untouched for app and auth routes.

### Neutrals
- **Ice Neutral** (`#F6F8FB`, RGB 246,248,251): Global canvas background; crisp, balanced, and free of yellow-green tint.
- **Pure White Surface** (`#FFFFFF`): Raised cards, modals, dropdown menus, and input surfaces.
- **Muted Navy Slate** (`#54718C`): Secondary captions, timestamps, placeholder text, and subheaders.
- **Structural Line** (`#D9E4EC`): Card borders, table dividers, and subtle structural frames.
- **Strong Line** (`#B8CCD9`): Input boundaries at rest, active tab indicator lines.

### Attendance Semantics
- **Present Green** (`#2DBE8C`, RGB 45,190,140 / subtle `#EDF9F4`): Present status, valid scan, running session.
- **Late Amber** (`#F5B83D`, RGB 245,184,61 / subtle `#FEF8EC`): Late status, closing session grace period, pending verification.
- **Absent Coral** (`#EF5B5B`, RGB 239,91,91 / subtle `#FDF1F1`): Absent status, expired QR code, validation error.

### Named Rules
- **The Rarity Rule**: Primary Attender Blue (`#0F76B0`) covers less than 15% of any viewport, preserving its visual pull.
- **The Dual-Signal Rule**: Never convey attendance status by color alone; always pair color with text labels ("Present", "Late", "Absent") and distinct status iconography.

## 3. Typography & Hierarchy

- **Display & Heading Font**: `Poppins` (Google Fonts, geometric clarity, friendly open counter-forms)
- **Body & Data Font**: `Inter` (Google Fonts, tall x-height, neutral readability, tabular numbers support)

### Scale
- **Heading 1** (Bold 700, 56px / 3.5rem, line-height 1.1, letter-spacing -0.03em): Primary hero statements and major display moments.
- **Heading 2** (SemiBold 600, 32px / 2rem, line-height 1.2, letter-spacing -0.02em): Section headers, modal titles, auth view headlines.
- **Subheading** (Medium 500, 20px / 1.25rem, line-height 1.4): Feature card titles, section leads, step names.
- **Body** (Regular 400, 18px / 1.125rem, line-height 1.65): Standard paragraphs, descriptions, explanatory text.
- **Label** (SemiBold 600, 12px / 0.75rem, line-height 1.4, letter-spacing 0.04em, uppercase): Input labels, table column headers, metadata tags.
- **Code/Session Token** (Bold 700, 24px–28px, letter-spacing 0.1em, `tabular-nums`): 6-digit session tokens.

## 4. Layout & Responsive Structure

- **Desktop (1024px+)**: Two-column layout with 240px persistent Deep Navy sidebar (`#072B4A`) and scrollable Ice Neutral canvas (`#F6F8FB`).
- **Mobile (360px–767px)**: Single-column view with top app bar, bottom navigation bar (Home, Classes, Scan, Profile), and full-bleed action sheets.
- **Equal Edges**: 16px horizontal gutter on mobile, 24px on tablet, 32px on desktop.

## 5. Components & UI Primitives

All complex interactive controls adopt accessible, unstyled primitives (Base UI / Radix):
- **Buttons**: Minimum 44px tap target height, 8px rounded corners (`--radius-sm`).
- **Form Fields**: Clean 44px inputs with 1px border (`#D9E4EC`), focusing with 2px Attender Blue ring (`#0F76B0`).
- **Status Chips**: 24px height, full-rounded pills (`rounded-full`), soft semantic background + solid text.
- **QR Display Box**: High-contrast white canvas, minimum 260x260px, rounded corners, refreshing progress bar.

## 6. Brand Assets & Visual Media

The project's assets are organized directly under `/public`:

```
public/
  favicon.ico                     Root browser favicon
  site.webmanifest                PWA Web Manifest
  icons/
    favicon-16x16.png             16px tab icon
    favicon-32x32.png             32px standard icon
    favicon-48x48.png             48px icon
    apple-touch-icon.png          180px iOS home screen icon
    icon-192.png                  192px Android/PWA icon
    icon-512.png                  512px Android/PWA splash icon
  images/
    brand/
      attender-icon-blue.svg       Vector primary icon mark
      attender-icon-white.svg      Vector white icon mark
      attender-icon-navy.svg       Vector navy icon mark
      attender-logo-horizontal.svg Vector horizontal brand lockup
      attender-logo-horizontal-white.svg Vector white horizontal lockup
      attender-logo-stacked.svg    Vector stacked brand lockup
      attender-logo-stacked-white.svg Vector white stacked lockup
    illustrations/
      attender-classroom.svg      Classroom attendance scene
      attender-clear-record.svg   Checklist and verified record scene
      attender-instant-checkin.svg Mobile phone check-in scene
    patterns/
      attender-pattern-light.png  Subtle background brand texture
      attender-pattern-blue.png   Blue hero texture
      attender-pattern-navy.png   Navy card texture
    social/
      attender-avatar-blue-800.png Social profile avatar
      attender-avatar-navy-800.png
      attender-avatar-white-800.png
    app-icons/
      attender-app-icon-blue-1024.png 1024px App store icon
```

## 7. Motion & Micro-interactions

- **Transitions**: 150ms `ease-out` for hover states and button presses; 250ms `cubic-bezier(0.16, 1, 0.3, 1)` for sheet/modal entrances.
- **QR Pulse**: Smooth countdown timer circle (60s tick duration) with clear visual urgency warning in the final 10 seconds.
- **Check-in Success**: Tactile 200ms scale-pop animation on checkmark icon with immediate green feedback chip.

## 8. Accessibility & Quality Rules

- **Contrast**: All text meets WCAG AA standards (minimum 4.5:1 for body copy; Deep Navy `#072B4A` against Ice Neutral `#F6F8FB` exceeds 13:1; `#FFFFFF` and `#DCEEF9` on `#0B4A78` exceed 7:1).
- **Reduced Motion**: Respect `prefers-reduced-motion` across all micro-interactions and scroll reveals.
- **Focus Rings**: Standard 2px solid `#0F76B0` with 2px offset on all keyboard focusables.

## 9. Landing Page Patterns & Lessons Learned

- **SVG Brand Mark ViewBox Safety**: Keep horizontal lockups (`attender-logo-horizontal.svg` and `-white.svg`) at `viewBox="0 0 680 148"` with `translate(0, 8) scale(0.25)` so the bottom edge of the icon path never clips. Always render vector lockups via `<Brand />` instead of raster PNGs.
- **Iconography**: Standardize landing icons on **Lineicons** (`@lineiconshq/react-lineicons` + `@lineiconshq/free-icons`, `Stroke` variants). For icon-backed cards (`How It Works` steps, `Pricing` card), use large background icons (`96px–136px`) rotated `-45deg` (`-rotate-45`), offset slightly past the card corner (`-right-5 -bottom-5` or `-right-7 -top-7`) at `0.08–0.12` opacity, and clipped by `overflow-hidden`.
- **Floating Island Header**: Use a sticky rounded-full pill island (`top-3 sm:top-4`, `h-[64px]`, `backdrop-blur`) with a detached floating rounded drawer (`rounded-3xl`) on mobile. Never combine `.icon-button` (`display: inline-flex`) with Tailwind `md:hidden` because `controls.css` overrides `display: none` on desktop.
- **Full-Screen Split Hero**: Cap viewport height with `lg:min-h-[min(calc(100svh-76px),860px)]` so tall monitors do not over-stretch the hero. Keep the left copy clean (no eyebrow pill) with generous vertical rhythm, and anchor the `#0B4A78` phone showcase flush to the bottom-right with only the top-left corner rounded (`rounded-tl-[44px] lg:rounded-tl-[64px]`). Anchor floating status chips relative to the phone wrapper, and clear them above the top bezel on `<640px` mobile.
- **Flush-Bottom Phone Mockups**: Replace static screenshot PNGs with live HTML/Tailwind UI mockups. Bottom-bleeding phones use `.landing-phone-flush` (`rounded-t-[34px] rounded-b-none border-b-0`), share `<PhoneStatusBar />` (dark obsidian Dynamic Island `#05070a` with sapphire lens dot so it never inverts to white in dark mode), use `--phone-screen` / `--phone-card`, and pair `.landing-phone-stage` radial spotlights with crisp metallic rim highlights (`--landing-phone-frame`). Keep QR matrices on a crisp white `#FFFFFF` tile even in dark mode for instant contrast.
- **Dark Mode Palette & Warm Amber Gold Accent**: Dark mode (`html[data-theme='dark']` initialized FOUC-free in `<head>` via `THEME_INIT_SCRIPT` and toggled via top-right `<ThemeToggle />` using `useSyncExternalStore`) anchors on rich slate-navy (`--paper: #0f172a` canvas, elevated `--surface: #172235` cards and headers, `--app-sidebar: #0b1322`, `--landing-navy: #0e2e52`, `--phone-screen: #111b2e`, `--phone-card: #1b2840`) paired with Attender Blue (`#1b8fd8`) and **Warm Amber Gold** (`--accent: #f5b83d`, `--accent-bright: #f8cd71`, `--headline-accent: #f5b83d` dark / `#d97706` light, `--accent-ink: #78530e` light). Light mode lightens `--landing-navy` to Cerulean Blue `#10639e` and gives `.landing-pill` warm cream gold framing (`#fef8ec` with `#f5b83d` dot). Keep `--primary` (`#0f76b0` / `#1b8fd8`) on roster count badges and primary buttons so `Present` green and `Late` amber warning chips stay visually distinct.
- **Editorial Italic Accent Typography (`Playfair Display`)**: Load `Playfair_Display` (`600`/`700`, `italic`, `--font-serif`) alongside `Poppins` and `Inter` in `src/app/layout.tsx`. Highlighted headline keywords apply `.landing-accent-italic` (`--font-accent`, italic bold, `1.05em`) in Warm Amber Gold across both light (`#d97706`) and dark (`#f5b83d`) surfaces.
- **Frosted Glassmorphic Surfaces (`Hero` & High-Blur `Header`)**: The sticky pill header (`.landing-nav-island`, heavy `backdrop-filter: blur(48px) saturate(180%)` over `rgba(255, 255, 255, 0.52)` light / `rgba(8, 16, 28, 0.54)` dark) and Hero right phone stage (`HeroPhonePreview` via `.landing-hero-glass` + `<GlassBackdrop />` rendering diffused `#4DB3E6`, `#0F76B0`, and `#F5B83D` ambient orbs behind a `blur(28px)` frosted layer — `rgba(226, 241, 252, 0.45)` light / `rgba(10, 32, 56, 0.52)` dark) share frosted specular rim borders (`--glass-border`). Tilt floating hero status chips (`±4deg`, `hover:rotate-0`) and animate only CSS `translate` in `@keyframes chip-float` so rotation is preserved.
- **Tailwind CSS v4 Layer Ordering & Margin/Hover Integrity**: Wrap global element resets (`a { color: inherit }`, `h1`–`h4`, `p { margin: 0 }`, form controls) inside `@layer base` in `src/styles/base.css` and `src/styles/controls.css`, and wrap shared component rules (`.auth-*`, `.field*`, `.button*`) inside `@layer components` so Tailwind `@layer utilities` (`mt-*`, `mb-*`, `hover:text-*`) never get overridden by unlayered CSS rules. Header links transition to `hover:text-[var(--headline-accent)]`; footer links on dark blue cards transition to `hover:text-[var(--accent-bright)]` with `ArrowAngularTopRightStroke` sliding in on hover.
- **Section Layout & Responsive Order**:
  - **Hero**: `lg:min-h-[calc(100svh-64px)]` full-height right glass showcase with rounded top-left corner (`rounded-tl-[44px] lg:rounded-tl-[64px]`), keeping `Room 204 Live` chip clear at `sm:-left-32 sm:bottom-24`.
  - **Partners**: Dual opposite-scrolling marquees with CSS gradient edge masks (`landing-marquee-mask`) and `min-w-0 overflow-hidden` to prevent `360px` horizontal overflow.
  - **Bento Features**: Asymmetric 12-column grid (`7/5` then `5/7`) with centered card typography and uncropped Mon–Fri chart bars (`Wed` in `--accent`).
  - **How It Works**: Mobile-first ordering places the QR scanner phone (`order-1`) above the 4 step cards (`order-2`/`order-3`), expanding to a 3-column hub on `lg:`.
  - **Contact Banner & Detached Blue Footer**: Detached `--landing-navy` (`#10639e` light / `#092440` dark) rounded Contact Banner (heading left, button right only) above a matching detached rounded `--landing-navy` Footer card (`max-w-[1160px] rounded-[28px] sm:rounded-[32px]`) using white typography, the white vector `<Brand />`, and champagne-gold (`--accent-bright`) hover links.
- **Bidirectional Scroll Motion & File Size Limits**: `ScrollReveal` uses `IntersectionObserver` tracking scroll direction so elements animate in smoothly when scrolling both down and back up. Keep motion and glass keyframes in `src/styles/landing-motion.css` and `src/styles/landing-glass.css` separate from `src/styles/landing.css` so every CSS file stays `<= 200` code lines (`tools/quality/check-sizes.mjs`).
