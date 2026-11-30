# Attender Full-Stack Architecture & Integration Design Spec

**Date**: 2026-11-30  
**Scope**: Replace mocked `sessionStorage`/in-memory frontend state in `attendernextjs` with a clean BFF DAL + Server Actions layer backed by live `attendergolang` REST endpoints, and complete all computed analytics, calendar, session expiry, and enrollment workflows in Go + GORM SQLite.

---

## 1. Architecture Pattern

- **Frontend (`attendernextjs`)**: Next.js 16 App Router BFF architecture adhering to `AGENTS.md`:
  - `src/server/dal/*` (`import 'server-only'`) owns HTTP-only auth cookies (`attender_access_token`, `attender_refresh_token`), automatic access token refresh via `POST /api/v1/auth/refresh`, typed fetches against `GO_API_URL` (`http://localhost:8080/api/v1`), and safe failure mapping.
  - Typed Server Actions under feature namespaces (`src/features/*/actions/*`) + app-shared mutations (`src/components/app/actions.ts` or `src/server/actions/*`) validate inputs via shared Zod contracts (`src/lib/contracts/*`) and mutate Go REST endpoints using `actionResult`.
  - Thin BFF polling route `GET /api/v1/sessions/[id]/live` proxies live session countdown & roster updates every 4s using HTTP-only cookies.
  - `(app)/layout.tsx` authenticates server-side, redirects unauthenticated traffic to `/login` and un-onboarded accounts to `/onboarding`, hydrates `WorkspaceBootstrap` from Go on SSR, and supplies it to the client workspace provider.
- **Backend (`attendergolang`)**: Fiber v2 + GORM SQLite Clean Architecture (`cmd/{app,migrate,seed}`, `internal/{config,database,domain,application,infrastructure,presentation,utils}`):
  - Enforces role-locked onboarding, teacher/student RBAC, cryptographic check-in code generation & `CodeExpiresAt` server-side auto-rotation, classroom geofence radius, duplicate check-in rejection, absent snapshot creation when closing sessions, and transactional `excused` attendance updates upon excuse approval.

---

## 2. Go Backend Domain & Endpoint Extensions (`/api/v1`)

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/v1/auth/signup`, `/login`, `/refresh`, `/logout` | `POST` | JWT access + refresh token issuance, rotation & revocation |
| `/api/v1/profile`, `/profile/onboarding` | `GET`/`PUT`/`POST` | Profile fetch/update + one-time immutable role lock & starter class setup |
| `/api/v1/dashboard` | `GET` | Role-aware computed KPIs, 6-period stacked trend, course health, at-risk/consistency/agenda |
| `/api/v1/classes`, `/classes/:id` | `GET`/`POST`/`PUT`/`DELETE` | CRUD courses + weekly schedules + computed class session counts & turnout rates |
| `/api/v1/classes/join` | `POST` | Student self-enrollment by course code |
| `/api/v1/classes/students`, `/classes/students/bulk` | `GET`/`POST` | Teacher student directory (real attendance rate, missed streak, last seen) + single/bulk enrollment |
| `/api/v1/sessions`, `/sessions/:id` | `GET`/`POST` | Active session (`secondsRemaining` server-computed), past session history summaries, per-session roster detail |
| `/api/v1/sessions/:classId/rotate`, `/close` | `POST` | Rotate 6-char QR/backup code or close active session (writes absent records cleanly) |
| `/api/v1/attendance/checkin`, `/receipts` | `POST`/`GET` | Student check-in verification + timestamped check-in receipts |
| `/api/v1/attendance/sessions/:sessionId/roster/:studentId` | `PATCH` | Teacher roster status override (`present`, `late`, `absent`, `excused`) |
| `/api/v1/calendar` | `GET` | Schedule-derived meetings overlaid with real attendance/holiday events (`CampusEvent`) |
| `/api/v1/requests`, `/requests/:id/review` | `GET`/`POST`/`PATCH` | Student absence excuse submission + teacher approval/rejection synced to attendance records |

---

## 3. Data & Code Hygiene Rules

- Zero cross-feature imports in `attendernextjs`; shared types live in `src/lib/types/attender.ts`, contracts in `src/lib/contracts/*`, server code in `src/server/*`.
- Maintain strict `AGENTS.md` code limits (`<= 200` lines/file, `<= 60` lines/route & function, complexity `<= 10`, params `<= 4`).
- Seed script (`attendergolang/cmd/seed`) uses `TeacherPass123!` and `StudentPass123!` so demo quick-fill signs directly into live seeded SQLite accounts.
