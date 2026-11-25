---
name: Attender
description: Official design system for the Attender classroom attendance application based on the 2026 Brand Guidelines.
colors:
  primary: "#0F76B0"
  primary-hover: "#0C5E8C"
  primary-subtle: "#EBF5FA"
  secondary: "#4DB3E6"
  tertiary: "#072B4A"
  neutral-bg: "#F5F7F2"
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
- **Cloud Neutral (`#F5F7F2`)**: Soft, tactile canvas replacing harsh cold whites.
- **Sky Blue (`#4DB3E6`)**: Vibrant accent for secondary highlights and interactive cues.
- **Semantic Signals**: Present Green (`#2DBE8C`), Late Amber (`#F5B83D`), and Absent Coral (`#EF5B5B`).

## 2. Colors & Palette Architecture

### Brand Primary & Secondary
- **Attender Blue** (`#0F76B0`, RGB 15,118,176): Primary calls to action, active navigation, focused outlines, and brand marks.
- **Attender Blue Hover** (`#0C5E8C`): Active hover and pressed states.
- **Attender Blue Subtle** (`#EBF5FA`): Soft selection tint, table highlight rows, and active badge backgrounds.
- **Sky Blue** (`#4DB3E6`, RGB 77,179,230): Secondary accents, progress rings, and illustration accents.
- **Deep Navy** (`#072B4A`, RGB 7,43,74): Tertiary brand anchor, header text, high-contrast dark surfaces, and auth headers.

### Neutrals
- **Cloud** (`#F5F7F2`, RGB 245,247,242): Global canvas background; warm, humane, and restful on eyes.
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

- **Desktop (1024px+)**: Two-column layout with 240px persistent Deep Navy sidebar (`#072B4A`) and scrollable Cloud canvas (`#F5F7F2`).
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

- **Contrast**: All text meets WCAG AA standards (minimum 4.5:1 for body copy; Deep Navy `#072B4A` against Cloud `#F5F7F2` achieves 12.8:1).
- **Reduced Motion**: Respect `prefers-reduced-motion` across all micro-interactions.
- **Focus Rings**: Standard 2px solid `#0F76B0` with 2px offset on all keyboard focusables.
