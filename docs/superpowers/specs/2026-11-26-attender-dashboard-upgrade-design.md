# Attender Dashboard UI & Feature Upgrade Design Spec

**Date**: 2026-11-26  
**Scope**: Upgrade authenticated `(app)` UI density, charts, and tables across existing routes while adding Course Calendar (`/calendar`), Excuse Requests (`/requests`), and At-Risk Attendance Alerts (`/dashboard`, `/classes`, `/sessions`).  
**Brand & Craft Constraints**: Preserve `DESIGN.md` tokens (`#0F76B0` Attender Blue, `#072B4A` Deep Navy collapsible sidebar, `#F5F7F2` Cloud Neutral, Obsidian Dark Mode, Semantic Dual-Signal badges `#2DBE8C` / `#F5B83D` / `#EF5B5B`), `AGENTS.md` size/boundary limits, `>= 44x44px` tap targets, and `360px` mobile parity.

---

## 1. Visual Language & Chart System

Instead of introducing external charting bloat or adopting TeamHub's mint palette, build a lightweight SSR-safe SVG + Tailwind visualization kit under `src/components/ui/charts/` that natively honors CSS variables (`tokens.css`) in both light and dark modes:

- **`MetricSummaryCard`**: 2-tier KPI card pairing a `tabular-nums` metric headline, delta badge (`+4 vs last session` / `+3.2%`), secondary breakdown sub-line (`24 On-Time · 3 Late`), and optional accent surface mode (`success-subtle`, `primary-subtle`, or standard surface) so 1–2 focal cards stand out cleanly without visual clutter.
- **`SemiCircleGauge`**: 180-degree SVG gauge arc displaying term or personal attendance health percentage (`87.4%`) plus trend pill (`+4.7% vs last month`).
- **`StackedAttendanceBars`**: 6-period rounded vertical bar chart comparing `Present`, `Late`, `Absent`, and `Excused` counts with hover/focus breakdown tooltip popover.
- **`SegmentedProgressTrack`**: Vertical tick-bar strip (discrete vertical segments filled proportionally in `--primary`, `--success`, or `--warning`) for fast per-course rate scanning (`CS 301 · 94.7%`, `CS 204 · 76.5%`).
- **`AttendanceDonut`**: Clean ring chart for Excuse Request categories (`Medical`, `Academic`, `Personal`) and session outcomes with center total and Dual-Signal legend rows.
- **`RosterDataTable` & `GridListToggle`**: Shared searchable, filterable, sortable, and paginated directory table featuring initials avatars, student IDs (`STU-1042`), check-in method chips (`QR Scan`, `Manual Code`, `Override`), and pagination footer (`Show 5 / 10 of N`).

---

## 2. Navigation & Information Architecture (Option A)

### Desktop & Tablet (`>= 768px`)
- Collapsible Deep Navy sidebar (`244px` expanded <-> `76px` centered icon rail) expands cleanly to 7 links:
  1. `Dashboard` (`/dashboard`)
  2. `Classes` (`/classes`)
  3. `Calendar` (`/calendar`)
  4. `Live Sessions` (`/sessions`)
  5. `QR Check-In` (`/scan`)
  6. `Requests` (`/requests`)
  7. `Profile` (`/profile`)

### Mobile (`<= 767px`)
- Retains a **single opaque fixed 4-tab bottom bar** (`Home`, `Classes`, `Sessions`/`Scan`, `Profile`) with zero multi-row crowding on `360px` viewports.
- Adds a compact **`Pages` / Navigation Drawer button** (`@base-ui/react/dialog`) in the mobile top header exposing 1-tap navigation to `/calendar` and `/requests` alongside quick entry links on `/dashboard`.

---

## 3. Route-by-Route Feature & UI Architecture

### A. Dashboard (`/dashboard`)
- **4-Column Diagnostic KPI Row** (`2x2` compact grid on `360px` mobile):
  - *Teacher*: `Present Today` (soft `--success-subtle` focus card with `On-Time` vs `Late` split), `Term Attendance Rate`, `Pending Excuse Requests`, `At-Risk Students (< 80%)`.
  - *Student*: `Overall Standing Rate`, `Sessions Attended`, `Late Check-Ins`, `Pending Requests`.
- **Analytics Row (2-Column Desktop / Stacked Mobile)**:
  - Left: `Attendance Overview` (`StackedAttendanceBars` across the last 6 sessions/weeks with timeframe filter).
  - Right: `Attendance Health` (`SemiCircleGauge` + `SegmentedProgressTrack` list by course).
- **Operational Insights Row**:
  - *Teacher*: **`At-Risk Student Alerts`** (highlights students `< 80%` or `2+` consecutive absences) paired with **`Highest Consistency`** student leaderboard and today's **`Upcoming Session Agenda`**.
  - *Student*: **`Today's Class Timetable`** paired with **`Recent Verified Receipts`** and **`Excuse Request Status`** summary.

### B. Classes & Student Directory (`/classes`)
- *Teacher View*: Adds top `@base-ui/react/tabs` toggle between **`Schedules`** (course cards, day filter, Zod-validated `Add Class` dialog, `Start Session` action) and **`Student Directory`** (searchable/filterable across enrolled students with **`Grid` / `Table` view toggle**, initials avatars, student IDs, attendance percentage, and alert indicator for `< 80%`).
- *Student View*: Retains standing filter (`All`, `On Track >= 85%`, `Needs Attention < 85%`), upgrades progress bars to `SegmentedProgressTrack` + `tabular-nums` session counts, and keeps expandable last check-in log.

### C. Course & Session Calendar (`/calendar`)
- Interactive **Month Calendar Grid** with previous/next month controls, date cell markers (scheduled session, present/excused/missed status, campus holiday), and Dual-Signal legend.
- **Horizontal Week Strip** (`Mon–Sun`) synced to a **Session Time-Slot Agenda** list (`09:00 AM · CS 301 Software Engineering · Room 204`).
- Contextual CTA per selected date: Instructors can launch `Start Session` for any scheduled slot; Students can trigger `Request Excuse` pre-filled with that class and date.

### D. Excuse & Absence Requests (`/requests`)
- **Summary Strip + Category Donut**: 4 compact KPI cards (`Total Requests`, `Pending Review`, `Approved`, `Declined`) paired with `AttendanceDonut` (`Medical`, `Academic`, `Personal`).
- **Searchable & Paginated Activity Table**: Shows avatar + student (`STU-xxxx`), course, requested session date, category chip, note excerpt, Dual-Signal `StatusBadge` (`Approved`, `Pending`, `Rejected`), and:
  - *Teacher Actions*: Inline 1-click **`Approve`** and **`Reject`** buttons (`min-h-[44px]`) directly on pending rows with live KPI recalculation.
  - *Student Actions*: **`New Request`** modal (`@base-ui/react/dialog`) validated via shared Zod contract (`src/lib/contracts/requests.ts`) allowing students to submit new absence excuses and track approval status.

### E. Live Sessions (`/sessions`) & QR Check-In (`/scan`)
- Preserves role guards (`permission-denied` state), `260x260px` `<QrCodeMatrix>`, 6-character code box, Rotate/Close actions, and `input-otp` check-in terminal.
- Upgrades `/sessions` roster panel with initials avatars, **`Check-In Channel`** pills (`QR Scan`, `Manual Code`, `Override`), search/status tabs, pagination footer, and `Excused` override option alongside `Present`/`Late`/`Absent`.
- Upgrades `/scan` receipts with channel indicators and 1-tap `Request Excuse` link if a session expired.

---

## 4. Contracts, Mock Store & Code Boundaries

- **Pure Zod Contracts**: Add `src/lib/contracts/requests.ts` (`excuseCategory`, `excuseStatus`, `createExcuseRequestInput`, `reviewExcuseRequestInput`). Reuse `createClassInput`, `createSessionInput`, and `submitAttendanceInput`.
- **Feature Boundaries**: Zero imports between `src/features/*`.
  - Shared chart primitives & data-table helpers live in `src/components/ui/charts/` and `src/components/ui/data-table/`.
  - Cross-role app screens (`Dashboard`, `Calendar`, `Requests`, shell/navigation) compose cleanly under `src/components/app/` and feature components under the 6 canonical `AGENTS.md` namespaces (`auth`, `teacher-classes`, `teacher-sessions`, `student-classes`, `attendance-qr`, `profile`).
- **Five-State & Size Discipline**: Wrap `/calendar` and `/requests` in `<FiveStateFrame>` (`loading` skeleton, `empty`, `error`, `permission-denied`, `success`). Enforce `<= 200` lines per file, `<= 60` lines per route/function, complexity `<= 10`, and max `4` parameters across every file.

---

## 5. Verification Plan

1. Update unit tests in `tools/quality` + add contract validation tests for `src/lib/contracts/requests.ts`.
2. Run `pnpm format`, `pnpm typecheck`, `pnpm lint` (ESLint boundaries + size checks), `pnpm format:check`, `pnpm test`, and `pnpm build`.
3. Inspect desktop (`1440px` expanded & `768px` collapsed rail), Light & Dark themes, and `360px` mobile screens (verifying zero overflow, single opaque mobile nav, interactive chart tooltips, request approval/submission, and directory search/pagination) in headless Chrome before completion.
