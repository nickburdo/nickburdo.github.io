# Replace The Hood with Booking Demo in Projects

**Status:** Approved (2026-12-03)

## Decisions

- The Hood is removed completely: `data/projects.ts` entry, `/projects/hood`
  page and `public/data/projects/hood/` screenshots. The CV entry stays.
- New project title: **Booking Demo** (https://github.com/nickburdo/booking-demo).
- Screenshots are taken from the live site and reviewed by the owner before commit.
- Revision (owner, 2026-12-03): `landing.jpg` is not shown on the page; the
  file stays in the folder as a spare. Shown: booking form (featured), admin,
  AI chat panel.
- Content is drafted only from facts in the repo README, `docs/api.md` and
  `package.json`; Lessons learned approved by the owner.
- Historical docs (`docs/plans/*`, `docs/projects-solution.md`) are not edited.

## Steps

1. Branch `feature/projects-booking-demo` from up-to-date `main`.
2. Capture 3–4 screenshots from the live site (landing, booking form, admin
   with the demo login, AI chat) into `public/data/projects/booking-demo/`.
3. `app/data/projects.ts`: replace the `hood` entry with `booking-demo`
   (same position, third).
4. `HomeProjectsSection.vue`: replace the `hood` card with `booking-demo`.
5. Delete `public/data/projects/hood/`.
6. Run DoD checks: `npx eslint .`, `npx nuxi typecheck`, `npm run generate`;
   review `git diff`; commit.

## Content

- **Stack:** Nuxt 4 / Vue 3 / TypeScript / Express / Cloudflare Workers / D1 /
  Workers AI / Stripe
- **Home card:** Coffee shop table booking end to end: form, admin, scripted and
  AI chat, Stripe test prepayment.
- **Summary:** A demo website for a fictional coffee shop, built step by step to
  learn how online table booking and prepayment work end to end.
- **Implemented:**
  - Landing page with menu, opening hours and map in English, Russian and Ukrainian.
  - Booking API with availability, create, view and cancel; double booking is
    prevented by the database.
  - Booking form with a Turnstile bot check, a private reservation page, and
    Telegram notifications to the owner.
  - Admin area to confirm, cancel or mark no-shows, with a public demo login and
    masked guest data.
  - Scripted chat and an AI chat (Workers AI) that books, finds and cancels
    reservations through the same services.
  - Pre-order with 20% off prepayment on Stripe Checkout in test mode, with
    automatic refunds on cancellation.
- **Technical decisions:**
  - Each reservation's slots are written in one D1 transaction, so concurrent
    bookings cannot overlap.
  - The AI only proposes an action: nothing happens until the guest confirms a
    summary written by the server.
  - Prices come from the menu on the server, and payment status comes from
    Stripe's signed webhook.
  - Rate limits on booking, login and chat endpoints.
  - Built in versions v1–v7, each with its own plan and ADRs.
- **Lessons learned:** Building booking end to end showed that the hard parts
  are not the form but the rules around it: concurrency, cancellations, refunds,
  and keeping an AI assistant from acting on its own.
- **Links:** View on GitHub; Live Demo (https://booking-demo-web.nick-burdo.workers.dev).
