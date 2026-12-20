# Health Monitor — update description: Platform API backend

**Status:** Approved (2026-12-20)

## Intent

Health Monitor no longer stores data in IndexedDB: it uses the external
Platform API (Hono, Cloudflare Workers, D1, Drizzle ORM). Update the
project's detail page and home gallery card to match. Sources:
`health-monitor/README.md`, `platform-api/README.md`.

## Facts from the READMEs

- Health Monitor: Nuxt 4 + Nuxt UI; data (glucose, blood pressure, weight,
  symptoms) stored in Platform API; guests see read-only demo data; sign-in
  with username + password or Google, each user sees and edits only their
  own data; light / dark theme (follows OS on first visit, then saved);
  CSV export per entity; static site on Cloudflare Pages.
- Platform API: reusable REST API for several frontends (Job Tracker,
  Health Monitor); TypeScript, Hono, Cloudflare Workers, Cloudflare D1
  (separate databases per app + auth), Drizzle ORM, Zod, Vitest; JWT,
  Google Sign-In, OpenAPI / Swagger UI. Public repo:
  https://github.com/nickburdo/platform-api.

## Changes (approved copy)

`app/data/projects.ts`, project `health-monitor`:

- **Summary** (new): A personal health tracking application for monitoring
  blood glucose, blood pressure, weight, and symptoms with simple visual
  trends and quick daily data entry. Data is stored in a shared REST API
  (Platform API); guests see read-only demo data, signed-in users manage
  only their own.
- **Stack:** `Nuxt 4, Vue 3, TypeScript, IndexDB` →
  `Nuxt 4, Vue 3, TypeScript, Nuxt UI, Platform API (Hono, Cloudflare
  Workers, D1), Cloudflare Pages`
- **Implemented** — replace the PWA item (no PWA in the current code) and
  add accounts; 5 items:
  - Added separate tracking flows for glucose, blood pressure, weight, and
    symptoms. _(unchanged)_
  - Built dashboards with charts and statistics for different periods.
    _(unchanged)_
  - Implemented quick-entry forms optimized for frequent use.
    _(unchanged)_
  - Sign-in with username and password or Google: guests browse read-only
    demo data, users see and edit only their own records. _(new, replaces
    "Added filtering and historical views…")_
  - CSV export for every metric, plus light and dark themes. _(new,
    replaces "Prepared the application as a Progressive Web App…")_
- **Technical decisions** — replace the last item:
  - _(4 unchanged items)_
  - Data lives in Platform API — a separate, reusable REST backend (Hono on
    Cloudflare Workers, D1, Drizzle ORM) shared with other frontends; the
    app itself is a static site on Cloudflare Pages. _(replaces "Designed
    data structures to support future extensions…")_
- **Links:** add `Platform API on GitHub` →
  https://github.com/nickburdo/platform-api (public).
- **Lessons learned:** unchanged.

`HomeProjectsSection.vue`, gallery card:

- **Short stack:** `Nuxt 4 + Vue 3 · TypeScript · IndexedDB` →
  `Nuxt 4 + Vue 3 · TypeScript · Hono + Cloudflare D1`
- **Blurb:** unchanged.

## Open points for the owner

- Job Tracker is also served by Platform API (`job-tracker-db`), but its
  page still lists IndexDB and Prisma / PostgreSQL / Supabase. Owner: leave
  Job Tracker as is.

## Non-goals

- Screenshots, other projects, gallery layout.

## Steps

1. Branch `fix/health-monitor-backend` from up-to-date `main` _(done)_.
2. This plan — owner approval of the copy _(done)_.
3. Update `health-monitor` in `app/data/projects.ts`.
4. Update the Health Monitor short stack in `HomeProjectsSection.vue`.
5. Browser check: detail page and gallery card (1440 and 375px), gallery
   height check at 861–1140px still holds.
6. Definition of Done checks; commit; push / PR on owner's request.

## Decision log

- 2026-12-20 — Requested by owner: Health Monitor uses Platform API
  instead of IndexedDB.
- 2026-12-20 — Plan and copy approved; Job Tracker not touched (owner).
