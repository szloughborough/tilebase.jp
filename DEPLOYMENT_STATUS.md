# Deployment status — 2026-12-05

## Material sample room redesign release

- Source commit: c5e1d43c68b972aabfd27e75802a67716b4abc6c, pushed to GitHub main.
- Cloudflare Pages production deployment: https://dfa45ebb.tilebase.pages.dev ; official site https://tilebase.jp .
- All 47 sitemap URLs returned HTTP 200 with matching canonicals and no noindex. Official robots allows crawling; pages.dev remains noindex.
- Live browser verified candidate SKU TB-F-046 carrying into the sample form; no JavaScript page errors recorded. No real inquiry was submitted. Turnstile iframe loading was not confirmed in the automated browser; this release does not claim a renewed CAPTCHA/database/email end-to-end acceptance.
- Build: 51 pages, Astro check clean, 23 tests passed, static references and production readiness passed. See docs/material-sample-room-release-2026-12-05.md for scope and limits.
- Prior production deployment 0de9c5be-ea76-4d53-a013-43c7ed5b5327 remains the rollback reference. No backend, database migration, secrets or retention changes.

## Previous inquiry acceptance — 2026-11-22

The release enables actual inquiry reception on https://tilebase.jp. GitHub main is the source; Cloudflare Pages publication is manual via Wrangler.

## Verified

- Official domain HTTPS and Cloudflare custom-domain status active.
- Consent-based GA4 on the official host; preview-host analytics excluded. GA4 automatic form interactions disabled so draft or validation actions are not treated as accepted leads.
- A protected real Turnstile form submission returned an inquiry reference, persisted to D1, and generated a notification. Resend reported delivered to the authorized operator mailbox. Private test evidence is intentionally not in this repository.
- D1 saves before acknowledging success; notification failure does not discard the inquiry. Source origin, exact Turnstile hostname/action/success, payload size, rate limits and duplicate submission IDs are checked.
- Form records are retained for 30 days. Existing hourly retention Worker schedule was verified. Notification emails contain a reference only; customer data stays in D1.
- Temporary verification page, access gate and temporary credential are removed after acceptance.

## Operational limits

- A provider delivered receipt proves acceptance by the recipient mail server, not that the operator read the message or that it avoided the spam folder.
- The synthetic verification inquiry is not a customer lead. It is marked TEST and follows normal 30-day retention.
- No CRM interface is included. Review inquiries through the authenticated Cloudflare D1 console; follow up before expiry.
- The protected retry endpoint exists, but no automatic notification retry scheduler is configured. Check D1 for pending/failed notices when operating the site; mail-service outages do not remove saved inquiries.
- Product-specific performance reports, final quotes, shipping dates and commercial terms remain subject to SKU-specific verification and agreement.

## Releasing

Use the supported Node runtime, install dependencies, then `npm run build:production`. Supply the public Turnstile site key through the ignored production environment file or the build environment. Runtime secrets remain in Cloudflare. Run tests, Astro check, static audit and launch check before `wrangler pages deploy dist --project-name tilebase --branch main`. Do not reset readiness flags merely to make a failing deployment pass; record new evidence.
