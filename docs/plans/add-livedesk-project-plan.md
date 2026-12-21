# Add project: LiveDesk

**Status:** Approved (2026-12-21)

## Intent

Add LiveDesk to the portfolio — the home gallery, a project detail page and
the previous/next navigation. Source: `livedesk/README.md` (v1).

## Decisions (owner)

- Order: **after Emergency Dispatch Center and Pressure Sensors** —
  Emergency Dispatch Center, Pressure Sensors, LiveDesk, Job Tracker,
  Health Monitor, Booking Demo. Same order in data, gallery and prev/next.
- Links: **GitHub only** (repo is public, no live demo yet).
- Screenshots: the 2 from the README + a 3rd captured from the local demo.
- Branch `feature/add-livedesk-project` from `origin/main` _(done)_.

## Design (proposed calls, marked as mine)

- Slug: `livedesk` (repo name). _(my call)_
- Screenshots in `public/data/projects/livedesk/`, JPEG, featured one 16:9
  (gallery rule). _(my call)_
  - `queue-supervisor.jpg` (featured) and `operator-desk.jpg` — from
    `livedesk/docs/images/` (1280×800 PNG with a browser scrollbar on the
    right), cropped from the top-left to 1264×711 (16:9, no scrollbar).
  - `auto-assignment.jpg` — captured with Playwright from the local demo
    (`npx nx serve web`), supervisor view in `Auto` mode with several
    tickets in progress and SLA bars filling, 1280×720.
- Gallery: one new entry in `cardCopy` (blurb + short stack, max 3).

## Copy (approved)

- **Title:** LiveDesk
- **Summary:** A real-time support desk: a live queue of customer calls and
  chats for a supervisor and operators, with automatic or manual
  assignment. The same desk engine runs behind a NestJS WebSocket server or
  entirely in the browser in demo mode.
- **Stack:** Angular 22, NgRx 22, TypeScript, Angular CDK, NestJS 12,
  WebSocket, Nx 24, zod 4, Vitest 4
- **Gallery blurb:** Real-time support queue: live tickets, auto or manual
  assignment, one engine for the server and the in-browser demo.
- **Gallery stack:** Angular 22 + NgRx · NestJS WebSocket · Nx + zod
- **Implemented:**
  - Live queue of calls and chats: tickets arrive, wait, get assigned and
    close in real time; waiting times tick every second and a bar on each
    card fills up towards the SLA threshold.
  - `Auto` mode, where the server assigns tickets to free operators, and
    `Manual` mode, where the supervisor assigns them from a menu.
  - Operator desk: the current ticket, closing it, and status switching —
    online, on break, offline.
  - Connection awareness: a `Connected` / `Reconnecting…` indicator,
    actions turned off while offline, reconnection with exponential
    backoff.
  - Demo mode: the whole desk runs in the browser with simulated customers
    and operators.
- **Technical decisions:**
  - One framework-free desk engine shared by the NestJS gateway and the
    in-browser demo, behind one `SocketTransport` interface chosen by
    dependency injection — both modes behave the same.
  - The server is the source of truth: a click sends a command, and the
    screen changes only when the resulting event comes back; a snapshot on
    every connect fully replaces the client state.
  - Typed, validated contract: commands and events are zod discriminated
    unions with inferred TypeScript types; every incoming message is parsed
    from `unknown`, invalid ones are dropped.
  - Native WebSocket (`@nestjs/platform-ws`), no Socket.IO; reconnection
    with exponential backoff written by hand and covered by tests.
  - Zoneless Angular: everything on screen is a signal, components read the
    NgRx store through `selectSignal()`.
  - Nx monorepo with module boundaries enforced by tags; time, randomness
    and timers are injected, so no test depends on the real clock.
- **Lessons learned (draft, my wording — not in the README):** Making the
  server the only source of truth — commands out, events in — kept the UI
  simple and let the in-browser demo behave exactly like the real server.
  Injecting time and randomness turned a real-time app into something I
  could test without flaky timers.
- **Links:** View on GitHub — https://github.com/nickburdo/livedesk

## Non-goals

- No changes to existing projects' content, the gallery layout or the
  navigation logic.
- No changes to the livedesk repo.

## Steps

1. Branch from `origin/main` _(done)_.
2. This plan — owner approval of the plan and the copy _(done)_.
3. Crop the 2 README screenshots to 1264×711, save as JPEG to
   `public/data/projects/livedesk/`.
4. Run the livedesk demo locally, capture `auto-assignment` at 1280×720
   with Playwright, save as JPEG; stop the dev server.
5. `app/data/projects.ts`: add LiveDesk after Pressure Sensors.
6. `HomeProjectsSection.vue`: add LiveDesk to `cardCopy` after Pressure
   Sensors.
7. Browser check: gallery (6 frames, dots, loop), detail page, prev/next
   (Pressure Sensors ← LiveDesk → Job Tracker), 1440 and 375px.
8. Definition of Done: `npx eslint .`, `npx nuxi typecheck`,
   `npm run generate` (24 routes expected), `npm run format:check`,
   review `git diff`.
9. Commit; push and open the PR on owner's request.

## Decision log

- 2026-12-21 — Order after Emergency/Sensors, GitHub link only, 2 README
  screenshots + 1 captured, branch from `origin/main` (owner).
- 2026-12-21 — Plan and copy approved as drafted, incl. lessons learned
  (owner).
- 2026-12-21 — Implementation notes (my calls, flagged to owner):
  - Screenshot `alt` / `caption` texts written from what each screenshot
    shows (not covered by the approved copy).
  - First `auto-assignment` capture was retaken: it showed 6 busy operators
    but only 5 tickets in progress (Anna "Busy — Liam Carter" while Liam
    Carter was still waiting). Possibly a transient ordering issue in the
    livedesk demo; not investigated here.
