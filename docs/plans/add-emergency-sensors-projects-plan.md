# Add projects: Emergency Dispatch Center, Pressure Sensors

**Status:** Approved (2026-12-20)

## Intent

Add two new projects to the portfolio — the home gallery, the project detail
pages, and the previous/next navigation. Sources: the projects' own READMEs
and docs (`emergency-center/README.md`, `docs/decisions.md`;
`sensors-reader/README.md`, `docs/design.md`).

## Decisions (owner)

- Links: **Live Demo only** — both GitHub repos are private.
- Order: **new projects first** — Emergency Dispatch Center, Pressure
  Sensors, Job Tracker, Health Monitor, Booking Demo. Same order in data,
  gallery and prev/next navigation.
- Screenshots: Ukrainian UI as is.
- Branch `feature/add-emergency-sensors-projects` from
  `feature/project-prev-next` (third stacked PR: #14 → #15 → this).

## Design (proposed calls, marked as mine)

- Slugs: `emergency-center`, `sensors-reader` (repo names). _(my call)_
- Screenshots in `public/data/projects/<slug>/`, JPEG (like existing ones),
  featured one 16:9 (gallery rule). _(my call)_
  - Emergency Center: from `docs/screenshots/uk/` (1440×900, 16:10),
    cropped to 1440×810 from the top: `02-dispatcher-map` (featured),
    `05-request-assigned`, `10-admin-sync-log`.
  - Pressure Sensors: no screenshots in the repo — captured from the live
    demo with Playwright at 1440×810: sensor list (featured), sensor screen
    with live chart, history for a period.
- Gallery: two new entries in `cardCopy` with blurb + short stack (max 3).

## Copy (approved)

### Emergency Dispatch Center (`emergency-center`)

- **Title:** Emergency Dispatch Center
- **Summary:** A map-based dispatch center for a water utility: emergency
  requests come from an external ERP or are created by a dispatcher,
  assigned to repair crews, and status changes flow back to the ERP.
- **Stack:** React 19, TypeScript, ArcGIS Maps SDK, Calcite, Fastify,
  PostgreSQL + PostGIS, Docker, Cloudflare Workers, Render, Neon
- **Gallery blurb:** Water utility dispatch on a map: two-way sync with an
  unreliable ERP, live updates for crews.
- **Gallery stack:** React 19 + ArcGIS Maps SDK · Fastify · PostgreSQL +
  PostGIS
- **Implemented:**
  - Dispatcher map with point and pipeline-line layers, area selection,
    filters and real-time updates over SSE.
  - Request lifecycle: create on the map or on a pipe, assign and unassign
    crews, crews move requests through "in progress" → "done".
  - Roles: dispatcher, crew (sees only its own requests, mobile layout) and
    admin (network objects editor, users, sync log).
  - Two-way integration with a fake, deliberately unstable ERP: field
    mapping, retries, HMAC-signed webhooks and periodic pull.
  - Public demo mode with one-click sign-in and on-demand ERP events.
- **Technical decisions:**
  - Transactional Outbox: request changes and integration events commit in
    one transaction; a worker retries with exponential backoff and an
    `Idempotency-Key`.
  - "ERP wins" conflict rule with version checks; conflicts are resolved
    automatically and recorded in the sync log.
  - PostGIS geometry for both points and pipeline segments (LineString);
    requests on a pipe snap to the closest point.
  - Node 24 runs TypeScript directly (type stripping) — no build step for
    the backend; `tsc` only for type checks.
  - Free hosting: Cloudflare Worker serves the frontend and proxies the
    API, backend on Render, database on Neon.
- **Lessons learned (approved draft):** Integrating with a
  system you don't control is mostly about failure modes: retries,
  idempotency and version conflicts shaped the design more than the
  happy path. I also got hands-on with PostGIS and the ArcGIS Maps SDK web
  components.
- **Links:** Live Demo — https://emergency-center-demo.nick-burdo.workers.dev

### Pressure Sensors (`sensors-reader`)

- **Title:** Pressure Sensors
- **Summary:** A mobile-first PWA for reading pressure sensors. Data is
  simulated in the browser for now; the architecture lets a real source
  (MQTT, WebSocket, BLE, Modbus via a gateway) be plugged in by changing a
  single module.
- **Stack:** React 19, TypeScript, Vite, vite-plugin-pwa, SVG charts,
  Vercel
- **Gallery blurb:** Mobile-first PWA for pressure sensors: live charts,
  thresholds and history, ready for real hardware.
- **Gallery stack:** React 19 + TypeScript · PWA · Vercel
- **Implemented:**
  - Sensor list with current value, status and a 5-minute sparkline per
    sensor.
  - Sensor screen with a live chart (5 min / 15 min / 1 h), threshold
    zones, value at the pointer, min / avg / max and time in each status.
  - Threshold settings with chart preview, order validation and reset to
    defaults, saved on the device.
  - History for a period (up to 30 days) with spikes, gaps, alarm count
    and time without connection.
  - Installable PWA that works offline, including direct links to a
    sensor.
- **Technical decisions:**
  - The UI talks only to a `SensorDataSource` interface; swapping the
    simulator for real hardware is a one-line change.
  - Deterministic simulator: a value is a function of (sensor, time), so
    history for any period is computed on the fly and matches the live
    stream.
  - Statuses and thresholds live in the domain layer, not in the data
    source — a real sensor doesn't know thresholds.
  - History queries return per-bucket min / max / avg / coverage, matching
    a time-series database query; stale requests are cancelled with
    `AbortSignal`.
  - Charts are hand-written SVG — no charting library.
- **Lessons learned (approved draft):** Designing the data
  source contract first made the UI independent of where the data comes
  from. Building charts without a library taught me how much detail goes
  into gaps, spikes and touch interaction on small screens.
- **Links:** Live Demo — https://sensors-reader.vercel.app

## Non-goals

- No changes to existing projects' content, the gallery layout or the
  navigation logic.
- No GitHub links until the repos are public.

## Steps

1. Branch from `feature/project-prev-next` _(done)_.
2. This plan — owner approval of the plan and the copy _(done)_.
3. Emergency Center screenshots: crop 3 PNGs to 1440×810, save as JPEG to
   `public/data/projects/emergency-center/`.
4. Pressure Sensors screenshots: capture 3 screens from the live demo at
   1440×810, save as JPEG to `public/data/projects/sensors-reader/`.
5. `app/data/projects.ts`: add both projects at the start of `projects`.
6. `HomeProjectsSection.vue`: add both to the start of `cardCopy` (blurb +
   short stack).
7. Browser check: gallery (5 frames, dots, loop), both detail pages,
   prev/next wrap-around across 5 projects, 1440 and 375px.
8. Definition of Done: `npx eslint .`, `npx nuxi typecheck`,
   `npm run generate` (20 routes expected), `npm run format:check`,
   review `git diff`.
9. Commit; push and open the stacked PR on owner's request.

## Decision log

- 2026-12-20 — Live Demo only, new projects first, Ukrainian screenshots,
  branch from the nav branch (owner).
- 2026-12-20 — Plan and copy approved as drafted, incl. lessons learned
  (owner).
- 2026-12-20 — Implementation notes (my calls, flagged to owner):
  - `dispatcher-map` and `sync-log` had a browser scrollbar on the right;
    cropped to 1424×801 (still 16:9) instead of 1440×810 to remove it, as
    done for Booking Demo. `request-assigned` is 1440×810.
  - Pressure Sensors history screenshot: "Бак №2" for 6 h — 24 h / 7 d
    views of every sensor render as dense noise.
  - Screenshot `alt` / `caption` texts written from what each screenshot
    shows (not covered by the approved copy).
  - `npm run generate` prerenders 22 routes (each new page adds an HTML
    route and a `_payload.json`), not 20 as estimated.
