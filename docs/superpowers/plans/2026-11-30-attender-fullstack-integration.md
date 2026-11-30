# Attender Full-Stack Integration Implementation Plan

## Phase A: Go Backend Completion (`C:\Users\owner\Desktop\Personal\attendergolang`)

1. **Schema & Auto-Rotation Support**:
   - Add `CodeExpiresAt time.Time` to `AttendanceSession` + `CampusEvent` entity + migration in `internal/database/migrate.go`.
   - Implement `RotateIfExpired` on active sessions, `CloseSession` absent-row snapshot generation, and `GET /api/v1/sessions/:id` returning full session + roster details (`SessionDetailResponse`) plus `PastSessionSummary[]` in `ListSessions`.
2. **Real Analytics, Directory Metrics, Calendar & Request Sync**:
   - Add `POST /api/v1/classes/join` for students.
   - Replace hardcoded percentages in `ClassService` (`ListClasses`, `ListDirectory`) with live queries over `attendance_sessions` & `attendance_records`.
   - Update `RequestService.ReviewRequest` to mark matching session records `excused` on approval.
   - Implement `DashboardService` + `DashboardHandler` (`GET /api/v1/dashboard`) and `CalendarService` + `CalendarHandler` (`GET /api/v1/calendar`).
3. **Seed Data & Verification**:
   - Expand `cmd/seed/main.go` with `TeacherPass123!` / `StudentPass123!`, 3 courses (`CS 301`, `CS 310`, `CS 204`), 7 enrolled students, past sessions, receipts, campus events, and excuse requests.
   - Add tests for dashboard analytics, auto-rotation, session close snapshots, and calendar; verify `gofmt`, `go vet`, `go build`, `go test ./...`.

## Phase B: Next.js Contracts & Server BFF (`C:\Users\owner\Desktop\Personal\attendernextjs`)

1. **Env, Types & Contracts**:
   - Update `src/lib/env/schema.ts` (`GO_API_URL` default `http://localhost:8080/api/v1`, `DEMO_MODE` default `'false'`).
   - Add `code` and `room` to `createClassInput` & `updateClassInput` in `src/lib/contracts/classes.ts`.
   - Extract shared TypeScript domain/API response interfaces into `src/lib/types/attender.ts`.
2. **Server DAL & HTTP-Only Auth**:
   - Create `src/server/dal/cookies.ts` and `src/server/dal/go-client.ts` (Bearer forwarding, transparent refresh retry on 401, safe error mapping).
   - Create `src/server/dal/workspace.ts` (`loadWorkspaceBootstrap`, `getSessionUser`).
   - Create `src/app/api/v1/sessions/[id]/live/route.ts` for 4s client polling via HTTP-only cookies.
3. **Server Actions**:
   - Replace stub logic in `src/features/auth/actions/auth-actions.ts` (`loginAction`, `signupAction`, `logoutAction`, `completeOnboardingAction`) with real Go calls + cookie management.
   - Add `src/features/profile/actions/profile-actions.ts`, `src/features/teacher-classes/actions/class-actions.ts`, `src/features/teacher-sessions/actions/session-actions.ts`, `src/features/attendance-qr/actions/attendance-actions.ts`, and `src/server/actions/request-actions.ts` (accessible safely across shared `(app)` calendar/requests screens).

## Phase C: Frontend Wiring & End-to-End Verification

1. **Workspace Context & Route Guards**:
   - Protect `src/app/(app)/layout.tsx` via server `loadWorkspaceBootstrap()` redirecting cleanly to `/login` or `/onboarding`.
   - Convert `app-preview-context.tsx` into the server-backed workspace context invoking real Server Actions + 4s live polling on active sessions + refreshing SSR data via `router.refresh()`.
   - Update forms (`login-form`, `signup-form`, `onboarding`, `edit-profile-dialog`, `add-class-dialog`, `use-student-enrollment`, `session-launch-form`, `session-stage-controls`, `roster-row`, `check-in-terminal`, `requests-view`, `calendar-view`, `signout-card`) cleanly under ESLint size/complexity limits.
2. **Quality Gate & Live Integration Run**:
   - Verify `pnpm typecheck && pnpm lint && pnpm format:check`.
   - Boot live Go API + seeded SQLite DB + Next.js server and exercise full end-to-end API flows.
