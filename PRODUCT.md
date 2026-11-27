# Product Context: Attender

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js App Router, TypeScript, Tailwind CSS v4, Zod, Vitest, Go REST API backend.

## Users

- **Teachers**: Instructors managing classroom attendance. They create classes, define weekly schedules, initiate live attendance sessions, present QR codes, and audit real-time attendance rosters.
- **Students**: Learners who enroll in classes, scan classroom QR codes (or enter session backup codes), track attendance history, and monitor personal attendance percentages.

## Product Purpose

Attender eliminates the latency, interruption, and inaccuracies of manual classroom roll calls. It provides an immediate, secure, zero-friction attendance recording flow powered by time-bounded session codes and QR verification.

## Positioning

Unlike bloated enterprise learning management systems (LMS), Attender is a streamlined, purpose-built classroom attendance utility. It gives teachers instant visibility into student presence and allows students to record attendance in under three seconds on their mobile devices.

## Operating Context

Classrooms with varying network quality and diverse student devices (primarily smartphones, 360px–420px viewports). Teachers commonly project the QR code onto a classroom display or tablet, while students scan from their seats.

## Capabilities and Constraints

- **Role Immutability**: Role (Teacher vs. Student) is selected once during onboarding and cannot be altered.
- **Session Lifecycles**: A session is explicitly started by a teacher, produces an active 6–8 character random code and matching QR code, and closes when the class concludes.
- **Strict Validation**: Attendance submissions require an active session code match. Duplicate entries within the same session are rejected.
- **Five State Discipline**: Every view provides deterministic loading, empty, error, permission-denied, and success states.

## Brand Commitments

- **Name**: Attender
- **Visual Stance**: Academic clarity, professional confidence, zero visual noise.
- **Primary Color**: `#0F76B0` (Attender Blue — reliable, institutional, calm).
- **Secondary & Tertiary**: `#4DB3E6` (Sky Blue) and `#072B4A` (Deep Navy).
- **Neutral Canvas**: `#F6F8FB` (Ice Neutral).
- **Typography**: Poppins (Headings) and Inter (Body).

## Product Principles

1. **Frictionless in Class**: Attendance marking must take ≤ 3 seconds with zero ambiguity.
2. **Truthful Outcome Status**: Every attendance submission clearly confirms timestamp, class name, and status.
3. **Resilient to Network Latency**: Offline/poor connectivity triggers clear guidance without data loss.
4. **Equal Mobile Focus**: First-class 360px mobile viewport support for all student and teacher actions.

## Accessibility & Inclusion

- WCAG 2.1 AA contrast compliance on all interactive elements.
- Accessible touch targets (minimum 44x44px for touch interactions).
- Full keyboard navigability and visible focus rings (`--primary`).
- Fallback manual code entry for students with camera or browser permission constraints.
