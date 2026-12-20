# Projects section — gallery (carousel)

**Status:** Approved (2026-12-20)

## Intent

Replace the home page Projects card grid with a full-featured gallery of
frames that change one after another. Each frame shows one project large:
screenshot + text. Only the "View project" button links to the project
detail page (the whole frame is no longer a link).

## Decisions (owner)

- Desktop frame: screenshot on the left, **2/3 width, 100% height**; on the
  right, **1/3 width, 100% height** — title (larger than now), description,
  stack, "View project" button.
- Button: same style as hero "View CV" (`.button .button-primary`). It is the
  **only** link to the project details.
- Mobile: frame as the current card — screenshot on top, text below; new
  button style; details only via the button.
- Gallery: autoplay, prev/next arrows on hover, dots (total + current),
  swipe on tablets/mobile, mouse drag on desktop.
- Library: **Embla Carousel** (`embla-carousel-vue` + `embla-carousel-autoplay`).
- Transition: **slide, looped** (after the last frame comes the first).
- Autoplay: **6 s**, paused while the pointer is over the gallery or focus is
  inside; timer restarts after manual navigation; disabled under
  `prefers-reduced-motion`.
- Arrows on touch devices: **hidden** (swipe + dots only). On desktop they
  appear on gallery hover and on keyboard focus.

## Approaches considered

- **Embla Carousel** — picked: ~7 KB, headless (no CSS of its own, so the
  look stays in our scoped CSS), swipe + mouse drag built in, Vue binding,
  autoplay plugin, MIT.
- Swiper — most popular, ready-made dots/arrows, but ~40 KB and its own CSS
  to override.
- Hand-rolled (pointer events + transforms) — zero deps, but more code and
  risky drag/swipe edge cases.

## Design (proposed calls, marked as mine)

- Data: unchanged — same `cardCopy` + `getProjectBySlug` mapping in
  `HomeProjectsSection.vue` (featured screenshot, stack joined with " · ",
  home-specific blurb). _(my call)_
- Component: gallery markup lives directly in `HomeProjectsSection.vue` (one
  use site, no new component). _(my call)_
- Package versions: latest stable of `embla-carousel-vue` and
  `embla-carousel-autoplay` from npm at install time; exact API names
  (`selectedScrollSnap` vs `selectedSnap`, etc.) are taken from the docs of
  the installed version. _(my call)_
- Frame look: one rounded card with the current card's border, radius 28px,
  shadow and soft background; screenshot fills its 2/3 column
  (`object-fit: cover`, anchored top-left), frame height set by the
  screenshot's 16:10 ratio on the 2/3 column. Text column: vertical padding,
  content vertically centered, button at the bottom of the text block.
  _(my call)_
- Title size: `clamp(1.75rem, 3vw, 2.4rem)`, same letter-spacing style as
  section `h2` (now 1.25rem). _(my call)_
- Button styles (owner): move the `.button` family (`.button`,
  `.button:hover`, `.button-primary`, `.button-secondary`, `.button-link`)
  from `pages/index.vue` scoped CSS to `app/styles.css` as shared classes,
  rules unchanged, so the hero looks the same. The hero-only 520px
  `width: 100%` rule stays in `index.vue`. _(moving the whole family is my
  call, to keep the variants together)_
  The arrow icon from the current CTA stays inside the button.
- Old hover effects (card lift, image zoom) are removed — they belonged to
  the clickable card. Cursor `grab` / `grabbing` over the frame on desktop.
  _(my call)_
- Arrows: round 44px buttons with the arrow icon, over the left and right
  edges of the frame, vertically centered; shown only under
  `@media (hover: hover) and (pointer: fine)`, fading in on gallery
  `:hover` / `:focus-within`. _(my call)_
- Dots: centered below the frame, one per project, clickable; the active
  dot is wider and primary-colored. _(my call)_
- Drag vs button: Embla blocks the click when a drag happened, so dragging
  starting on the button doesn't open the project. _(my call, relies on
  Embla default)_
- Accessibility: gallery `role="region"` with
  `aria-roledescription="carousel"` and `aria-label="Projects"`; each frame
  `role="group"`, `aria-roledescription="slide"`, `aria-label="1 of 3"`;
  arrows and dots are `<button>`s with `aria-label`s; active dot has
  `aria-current="true"`; screenshot `alt=""` (title names it). _(my call)_
- Responsive: side-by-side above **860px**; stacked (screenshot 16:10 on top,
  text below) at 860px and below; smaller text padding below 520px —
  existing breakpoints. _(my call)_
- SSR / static build: Embla initializes on the client only (Vue binding
  mounts on the ref); the generated HTML still contains all frames, so
  content is present without JS (first frame visible). _(my call)_

## Non-goals

- Project detail pages, project data, Notes section — unchanged.
- No changes to `nuxt.config.ts`, workflows, or other dependencies.
- No keyboard arrow-key navigation beyond focusable arrows/dots.

## Steps

1. Branch `feature/projects-gallery` from up-to-date `main` _(done)_.
2. This plan — owner approval _(done)_.
3. `npm install embla-carousel-vue embla-carousel-autoplay` (package.json +
   lockfile).
4. Check the installed versions' Vue + autoplay API in the docs (context7).
5. `HomeProjectsSection.vue` script: set up the Embla composable (`loop`),
   Autoplay plugin (6 s, `stopOnInteraction: false`, stop on mouse enter /
   focus in), reduced-motion check, selected-index state from the `select`
   event, `scrollPrev` / `scrollNext` / `scrollTo` handlers.
6. Template: replace the grid with viewport → container → frames; frame =
   screenshot block + text block (title, description, stack, button
   `NuxtLink`); add arrows and dots; add ARIA attributes.
7. Move the `.button` family from `pages/index.vue` to `app/styles.css`.
8. Styles: remove grid/card-link/hover styles; add viewport, container,
   frame (2fr/1fr grid), screenshot, text column, title, arrows (hover-capable only), dots, cursor, reduced motion,
   860px and 520px breakpoints.
9. Browser check at 1440, 1024, 860, 375px: autoplay + pause on hover, loop,
   arrows (hover / keyboard focus), dots, mouse drag, touch swipe (device
   emulation), drag starting on the button doesn't navigate, button click
   navigates, frame click doesn't.
10. Definition of Done: `npx eslint .`, `npx nuxi typecheck`,
   `npm run generate`, `npm run format:check`, review `git diff`.
11. Commit on the branch; push / PR only on owner's request.

## Decision log

- 2026-12-20 — Library Embla, slide + loop, autoplay 6 s with hover pause,
  arrows hidden on touch (owner, via questions).
- 2026-12-20 — Plan approved, incl. the two Embla dependencies; button
  styles moved to `app/styles.css` instead of copied (owner).
- 2026-12-20 — Revisions after review (owner):
  - Screenshots must not be cropped sideways: screenshot column is 16:9,
    image at full width; card background shows below it when the text
    column is taller. Featured screenshots must be 16:9 — Booking Demo's
    `ai-chat.jpg` cropped to 1424×801, also removing the browser scrollbar.
  - Screenshot corners rounded on the text side: right on desktop, bottom
    on mobile.
  - Stack: max three items, home gallery only (detail pages keep the full
    stack): Job Tracker / Health Monitor — "Nuxt 4 + Vue 3", "TypeScript",
    "IndexedDB"; Booking Demo — "Nuxt 4 + Vue 3",
    "Cloudflare (Workers, D1, AI)", "Stripe". One per line on desktop,
    " · "-separated on mobile.
