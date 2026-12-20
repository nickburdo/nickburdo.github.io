# Project detail page — previous / next project navigation

**Status:** Approved (2026-12-20)

## Intent

At the bottom of each project detail page, let the visitor move to the
previous or next project without going back to the home page. Navigation
is circular, like the home gallery: the first project's "previous" is the
last one, the last project's "next" is the first one.

## Decisions (owner)

- Two pill buttons in the "View CV" style (`.button .button-primary`):
  left — previous project with its title, right — next project with its
  title.
- Circular order.
- Branch `feature/project-prev-next` from `feature/projects-gallery`
  (needs the shared `.button` styles moved to `app/styles.css` there);
  merged after the gallery PR.

## Approaches considered

- **Pill buttons** — picked by owner: compact, consistent with hero CTA.
- Cards with "Previous / Next project" caption + large title — more
  explicit, takes more space.

## Design (proposed calls, marked as mine)

- Order: the `projects` array in `app/data/projects.ts` (same as the
  gallery). New helper `getAdjacentProjects(slug)` there, returning
  `{ previous, next }` with wrap-around. _(my call)_
- Markup: new last section in `ProjectDetailPage.vue`, after Lessons
  Learned: `<nav aria-label="More projects">` with two `NuxtLink`s —
  "← {title}" and "{title} →", same arrow SVG as the gallery (mirrored for
  previous). `aria-label` "Previous project: {title}" / "Next project:
  {title}". _(my call)_
- Layout: inside `.project-container`, buttons pushed to the edges
  (`justify-content: space-between`); at 520px and below stacked, full
  width, previous on top. _(my call)_

## Non-goals

- No changes to project data content, the gallery, or other sections.
- No keyboard shortcuts for prev/next.

## Steps

1. Branch `feature/project-prev-next` from `feature/projects-gallery`
   _(done)_.
2. `app/data/projects.ts`: add `getAdjacentProjects(slug)`.
3. `ProjectDetailPage.vue` script: compute previous/next for the current
   project.
4. Template: add the nav section after Lessons Learned.
5. Styles: nav layout, icon, 520px stacked layout.
6. Browser check at 1440 and 375px: all three projects, circular wrap both
   ways, page content actually changes on navigation (same dynamic route).
7. Definition of Done: `npx eslint .`, `npx nuxi typecheck`,
   `npm run generate`, `npm run format:check`, review `git diff`.
8. Commit on the branch; push / PR only on owner's request.

## Decision log

- 2026-12-20 — Pill buttons, circular order, branch from the gallery
  branch (owner).
