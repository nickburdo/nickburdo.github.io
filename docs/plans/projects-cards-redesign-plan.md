# Projects section — card redesign

**Status:** Approved (2026-12-03)

## Intent

Make the home page Projects cards more visual and easier to use: show a
screenshot, make the whole card clickable, add an arrow to "View project", and
tone down the project stack, which currently stands out too much (bold,
primary color, above the description).

## Decisions (owner)

- Layout: variant **A** from the mockups — screenshot full-bleed on top of the
  card, then title, description, stack, "View project".
- Icon: **1** — arrow → (same path as the Engineering list arrow in
  `ProjectDetailPage.vue`).
- Stack: smaller, gray, under the description.
- Whole card is the link.

## Approaches considered

- **A. Full-bleed screenshot** — picked: cleanest, largest screenshot.
- B. Framed screenshot inset in the card — more decorative, smaller image.
- C. As A with stack chips — stack is more readable but takes 2 lines for
  Booking Demo (8 items).

## Design (proposed calls, marked as mine)

- Screenshot source: the project's featured screenshot from
  `app/data/projects.ts` (`featured` flag, else first) — no new data fields.
  _(my call)_
- Image: 16:10, `object-fit: cover`, anchored top-left, `loading="lazy"`,
  `alt=""` because the card's title already names it. _(my call)_
- Stack: one line joined with " · ", ~0.8rem, muted gray. _(my call on size
  and separator, as in the mockup)_
- Card is a single `NuxtLink`; "View project" + arrow at the bottom.
- Hover (as in the mockup): card lifts 4px, stronger border and shadow, image
  scales 1.03, "View project" turns primary, arrow moves 4px right.
  _(my call)_
- Keyboard: visible focus outline on the card. Reduced motion: no lift/scale/
  arrow movement. _(my call)_
- Responsive: unchanged breakpoints — 3 columns, 1 column below 860px,
  smaller padding below 520px.

## Non-goals

- Notes section cards, project detail pages, and project data are unchanged.
- No new dependencies, no icon library (inline SVG).

## Steps

1. Branch `feature/projects-cards-redesign` from up-to-date `main`.
2. `HomeProjectsSection.vue` script: add the featured screenshot `src` to
   each card's data.
3. Template: make the card a `NuxtLink`; add the image block; move the stack
   under the description; add the arrow SVG to "View project".
4. Styles: image block, stack style, CTA with arrow, hover, focus-visible,
   reduced motion; remove the old `.card-link` styles.
5. Check in the browser at 1440, 860 and 375px widths; mouse hover and
   keyboard Tab focus.
6. DoD: `npx eslint .`, `npx nuxi typecheck`, `npm run generate`; review
   `git diff`; commit; push; open PR.

## Revision (owner, 2026-12-03)

7. Resolve the ESLint/Prettier conflict on void elements: Prettier's
   `<img />` is the target style, so `eslint.config.mjs` sets
   `vue/html-self-closing` `html.void` to `always` (other options keep the
   plugin defaults). No new dependencies.

## Note

The Booking Demo card shows `booking-form.jpg` until PR #10 (featured
`ai-chat.jpg`) is merged; after that it shows `ai-chat.jpg` automatically.
