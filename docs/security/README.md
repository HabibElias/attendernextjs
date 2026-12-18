# Frontend Security Controls

The full security program (requirements mapping, role matrix, API inventory,
incident response, backup/DR, governance) lives in the API repository at
`attendergolang/docs/security/`. This page lists what the Next.js tier is
responsible for.

| Control                                                                      | Where                                                                            |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Tokens kept out of browser JavaScript (HttpOnly, SameSite, Secure cookies)   | `src/server/dal/cookies.ts`, `src/server/dal/mfa-cookie.ts`                      |
| Nonce-based Content-Security-Policy, generated per request                   | `src/proxy.ts`, `src/lib/security/csp.ts`, nonce applied in `src/app/layout.tsx` |
| HSTS, nosniff, frame denial, referrer and permissions policies               | `next.config.ts`                                                                 |
| CSRF defense for cookie-authenticated route handlers                         | `src/server/http/same-origin.ts`                                                 |
| Client IP / user agent forwarded to the API for audit and rate limits        | `src/server/dal/client-headers.ts`                                               |
| Shared validation contracts (password policy mirrors the API)                | `src/lib/contracts/*`                                                            |
| Safe error mapping: codes and generic messages only                          | `src/server/dal/go-errors.ts`, `src/server/actions/result.ts`                    |
| CAPTCHA (Cloudflare Turnstile) on sign-up and password reset                 | `src/components/ui/turnstile-widget.tsx`                                         |
| Email verification, password reset, MFA sign-in step                         | `src/features/auth/*`, `src/app/(auth)/*`                                        |
| Self-service security: password, MFA + backup codes, sessions, role requests | `src/features/account-security/*`, `/account/security`                           |
| Admin console: users, approvals, access review, audit trail, alerts, backups | `src/features/admin-console/*`, `/admin/*` (role `admin` + MFA)                  |
| CI: typecheck, lint, tests, dependency audit, CodeQL, ZAP baseline           | `.github/workflows/security.yml`                                                 |

## Rules for contributors

- Never put personal data (emails, names, tokens) in URLs or query strings.
- Never read or store tokens in client components, `localStorage` or
  `sessionStorage`.
- Inline scripts must carry the nonce from `headers().get('x-nonce')`.
- New state-changing route handlers call `assertSameOrigin(request)`; prefer
  Server Actions, which Next.js protects automatically.
- Validate every input with a contract from `src/lib/contracts`, on both sides.

## Local development stand-ins

- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` defaults to Cloudflare's always-pass test key.
- The API's log mailer prints verification and reset links to its console and
  `logs/dev-outbox.jsonl`.
