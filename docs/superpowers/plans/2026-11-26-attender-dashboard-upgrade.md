# Attender Dashboard UI & Feature Upgrade Plan

> **For agentic workers:** Implementing directly task-by-task (`writing-plans` -> execution) with strict compliance to `AGENTS.md` size limits (`<= 200` lines/file, `<= 60` lines/route & function, complexity `<= 10`, max `4` params) and `src/features/*` boundary isolation.

**Goal:** Upgrade Attender's authenticated workspace with custom TeamHub-inspired analytics charts, diagnostic KPI cards, searchable/paginated avatar tables, At-Risk Student Alerts, a Course & Session Calendar (`/calendar`), and an Excuse & Absence Request workflow (`/requests`) while preserving Attender Blue (`#0F76B0`), Deep Navy collapsible sidebar, Obsidian Dark Mode, Dual-Signal semantics, and `360px` mobile parity.

**Architecture:** Shared visualization and table primitives live under `src/components/ui/charts/` and `src/components/ui/data-table/`, reading tokens from `src/styles/tokens.css`. New Zod schemas for excuse requests sit in `src/lib/contracts/requests.ts`. Cross-role workspace screens (`Dashboard`, `Calendar`, `Requests`, shell/navigation) compose under `src/components/app/` while role-specific flows stay isolated inside their canonical `src/features/*` namespaces without cross-feature imports.

```mermaid
graph TD
    Contracts["src/lib/contracts/requests.ts"] --> Context["app-preview-context.tsx"]
    Mock["src/lib/mock/app-data.ts + analytics-data.ts"] --> Context
    Charts["src/components/ui/charts/*"] --> Dashboard["Dashboard /dashboard"]
    Charts --> Requests["Excuse Requests /requests"]
    DataTable["src/components/ui/data-table/*"] --> Directory["Classes Directory /classes"]
    DataTable --> Sessions["Live Sessions Roster /sessions"]
    DataTable --> Requests
    Context --> Shell["app-shell.tsx + mobile-pages-drawer.tsx"]
    Context --> Calendar["Course Calendar /calendar"]
```

**Tech Stack:** Next.js 16 App Router, TypeScript, Tailwind CSS v4, `@base-ui/react` (`Tabs`, `Select`, `Dialog`), `input-otp`, `@lineiconshq/react-lineicons`, Zod, Vitest.

## Global Constraints
- `src/app/**/{page,layout}.tsx` <= 60 nonblank/noncomment lines.
- All source and CSS files <= 200 nonblank lines; functions <= 60 lines; cyclomatic complexity <= 10; parameters <= 4.
- Zero imports between `src/features/<A>` and `src/features/<B>`.
- Every status indicator must pair color with label + icon (Dual-Signal Rule) and use `tabular-nums` for numbers.
- No eyebrow kickers above tool headings; no italic serif inside app workspace controls.
- Mobile (`<= 767px`) shows a single fixed 4-tab bottom bar plus a header page drawer; `360px` viewports have `0` horizontal overflow and `>= 44x44px` tap targets.

---

### Task 1: Request Contracts, Mock Analytics & Preview State Extensions
- **Files**:
  - Create: `src/lib/contracts/requests.ts`, `src/lib/contracts/requests.test.ts`, `src/lib/mock/analytics-data.ts`, `src/components/app/preview-state-helpers.ts`
  - Modify: `src/lib/mock/app-data.ts`, `src/components/app/app-preview-context.tsx`
- **Verification**: Validated via `pnpm typecheck` and `src/lib/contracts/requests.test.ts`.

### Task 2: Custom Charts, Avatar & Pagination Primitives
- **Files**:
  - Modify: `src/components/ui/status-badge.tsx`
  - Create: `src/components/ui/charts/metric-summary-card.tsx`, `src/components/ui/charts/semi-circle-gauge.tsx`, `src/components/ui/charts/stacked-attendance-bars.tsx`, `src/components/ui/charts/segmented-progress-track.tsx`, `src/components/ui/charts/attendance-donut.tsx`, `src/components/ui/data-table/user-avatar.tsx`, `src/components/ui/data-table/table-pagination.tsx`
- **Verification**: Strict <= 200 lines/file and <= 60 lines/fn, responsive dark/light tokens verified in typecheck + lint.

### Task 3: Collapsible 7-Link Sidebar & Mobile Quick-Access Pages Drawer
- **Files**:
  - Modify: `src/components/app/app-nav-config.ts`, `src/components/app/preview-toolbar.tsx`
  - Create: `src/components/app/mobile-pages-drawer.tsx`
- **Verification**: Desktop collapsible sidebar displays all 7 routes; mobile (`<= 767px`) displays a single 4-tab bottom bar plus header drawer access for `/calendar` and `/requests`.

### Task 4: Upgraded Dashboard (`/dashboard`) Analytics & At-Risk Insights
- **Files**:
  - Modify: `src/components/app/dashboard-cards.tsx`, `src/components/app/dashboard-view.tsx`
  - Create: `src/components/app/dashboard-insights.tsx`
- **Verification**: 4-column diagnostic KPI row, stacked trend bar chart with hover card, radial term gauge + segmented tracks, At-Risk Alerts & Consistency lists, `<FiveStateFrame>` compliance.

### Task 5: Upgraded Directory (`/classes`), Paginated Live Roster (`/sessions`) & Receipts (`/scan`)
- **Files**:
  - Create: `src/features/teacher-classes/components/student-directory-panel.tsx`
  - Modify: `src/features/teacher-classes/components/teacher-classes-view.tsx`, `src/features/student-classes/components/student-classes-view.tsx`, `src/features/teacher-sessions/components/session-roster-panel.tsx`, `src/features/attendance-qr/components/check-in-terminal.tsx`
- **Verification**: Grid/List directory toggle, search + course filter + pagination, roster channel chips (`QR Scan` / `Manual Code` / `Override`), zero cross-feature imports.

### Task 6: New Course Calendar (`/calendar`) & Excuse Requests (`/requests`) Routes
- **Files**:
  - Create: `src/components/app/calendar-grid-card.tsx`, `src/components/app/calendar-view.tsx`, `src/app/(app)/calendar/page.tsx`
  - Create: `src/components/app/excuse-request-dialog.tsx`, `src/components/app/requests-table.tsx`, `src/components/app/requests-view.tsx`, `src/app/(app)/requests/page.tsx`
- **Verification**: Interactive month switcher + day agenda CTAs; Teacher inline Approve/Reject + Student Zod-validated modal request submission; both routes <= 45 lines and wrapped in `<FiveStateFrame>`.

### Task 7: Formatting, Static Quality Gates & Verification
- Check Prettier formatting across every changed file, resolve any ESLint complexity/size notices cleanly, and verify via `pnpm typecheck`, `pnpm lint`, and `pnpm format:check` (plus testing `vitest` / `next build` cleanly within runtime permissions).
