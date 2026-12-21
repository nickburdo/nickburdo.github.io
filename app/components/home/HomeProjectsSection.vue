<template>
  <section id="projects" class="section">
    <div class="container">
      <div class="section-heading">
        <p class="eyebrow">Featured work</p>
        <h2>Projects</h2>
      </div>

      <div
        class="gallery"
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
        @focusin="onFocusIn"
        @focusout="onFocusOut"
      >
        <div ref="emblaRef" class="gallery-viewport">
          <div class="gallery-track">
            <div
              v-for="(project, index) in projects"
              :key="project.title"
              class="gallery-slide"
              role="group"
              aria-roledescription="slide"
              :aria-label="`${index + 1} of ${projects.length}`"
            >
              <article class="frame">
                <div v-if="project.image" class="frame-shot">
                  <img
                    :src="project.image"
                    alt=""
                    :loading="index === 0 ? 'eager' : 'lazy'"
                    draggable="false"
                  />
                </div>
                <div class="frame-body">
                  <h3>{{ project.title }}</h3>
                  <p class="frame-description">{{ project.description }}</p>
                  <ul class="frame-stack" aria-label="Technology stack">
                    <li v-for="tech in project.stack" :key="tech">
                      {{ tech }}
                    </li>
                  </ul>
                  <NuxtLink
                    :to="project.link"
                    class="button button-primary frame-cta"
                  >
                    View project
                    <svg
                      class="frame-cta-icon"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 11h11.2L13 7.8 14.4 6.4 20.4 12.4 14.4 18.4 13 17l3.2-3.2H5z"
                      />
                    </svg>
                  </NuxtLink>
                </div>
              </article>
            </div>
          </div>
        </div>

        <button
          type="button"
          class="gallery-arrow gallery-arrow-prev"
          aria-label="Previous project"
          @click="goPrev"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M5 11h11.2L13 7.8 14.4 6.4 20.4 12.4 14.4 18.4 13 17l3.2-3.2H5z"
            />
          </svg>
        </button>
        <button
          type="button"
          class="gallery-arrow gallery-arrow-next"
          aria-label="Next project"
          @click="goNext"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M5 11h11.2L13 7.8 14.4 6.4 20.4 12.4 14.4 18.4 13 17l3.2-3.2H5z"
            />
          </svg>
        </button>

        <div class="gallery-dots">
          <button
            v-for="(project, index) in projects"
            :key="project.title"
            type="button"
            class="gallery-dot"
            :class="{ 'is-active': index === selectedIndex }"
            :aria-label="`Show ${project.title}`"
            :aria-current="index === selectedIndex ? 'true' : undefined"
            @click="goTo(index)"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { EmblaCarouselType, EmblaPluginType } from 'embla-carousel';
import emblaCarouselVue from 'embla-carousel-vue';
import Autoplay from 'embla-carousel-autoplay';
import { getProjectBySlug } from '~/data/projects';

// Title and screenshot are sourced from data/projects.ts to avoid drifting
// from the project detail pages. The short blurb and the short stack (max
// three items) are home-specific; detail pages show the full stack.
const cardCopy = [
  {
    slug: 'emergency-center',
    description:
      'Water utility dispatch on a map: two-way sync with an unreliable ERP, live updates for crews.',
    stack: ['React 19 + ArcGIS Maps SDK', 'Fastify', 'PostgreSQL + PostGIS'],
  },
  {
    slug: 'sensors-reader',
    description:
      'Mobile-first PWA for pressure sensors: live charts, thresholds and history, ready for real hardware.',
    stack: ['React 19 + TypeScript', 'PWA', 'Vercel'],
  },
  {
    slug: 'livedesk',
    description:
      'Real-time support queue: live tickets, auto or manual assignment, one engine for the server and the in-browser demo.',
    stack: ['Angular 22 + NgRx', 'NestJS WebSocket', 'Nx + zod'],
  },
  {
    slug: 'job-tracker',
    description:
      'Application tracking tool with authentication, demo mode and row-level security.',
    stack: ['Nuxt 4 + Vue 3', 'TypeScript', 'IndexedDB'],
  },
  {
    slug: 'health-monitor',
    description:
      'Personal health metrics tracker with quick input, filters and lightweight visual reports.',
    stack: ['Nuxt 4 + Vue 3', 'TypeScript', 'Hono + Cloudflare D1'],
  },
  {
    slug: 'booking-demo',
    description:
      'Coffee shop table booking end to end: form, admin, scripted and AI chat, Stripe test prepayment.',
    stack: ['Nuxt 4 + Vue 3', 'Cloudflare (Workers, D1, AI)', 'Stripe'],
  },
] as const;

const projects = cardCopy.map(({ slug, description, stack }) => {
  const project = getProjectBySlug(slug);
  if (!project) {
    throw new Error(`Unknown project slug in HomeProjectsSection: ${slug}`);
  }

  // Same rule as the project detail page: featured screenshot, else first.
  const screenshot =
    project.screenshots.find((shot) => shot.featured) ?? project.screenshots[0];

  return {
    title: project.title,
    stack,
    description,
    image: screenshot?.src,
    link: `/projects/${project.slug}`,
  };
});

const AUTOPLAY_DELAY_MS = 6000;

// Plugins are added on the client only, and skipped entirely under
// prefers-reduced-motion (the plugin would otherwise restart on mouseleave).
const plugins = ref<EmblaPluginType[]>([]);
const [emblaRef, emblaApi] = emblaCarouselVue({ loop: true }, plugins);

const selectedIndex = ref(0);
const isHovered = ref(false);
const hasFocusWithin = ref(false);

const autoplay = () => emblaApi.value?.plugins().autoplay;

onMounted(() => {
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  if (reducedMotion) return;

  plugins.value = [
    Autoplay({
      delay: AUTOPLAY_DELAY_MS,
      stopOnInteraction: false,
      // Pause while the pointer is anywhere over the gallery, arrows and
      // dots included, not only over the Embla viewport.
      stopOnMouseEnter: true,
      // Focus is handled on the whole gallery in onFocusIn/onFocusOut.
      stopOnFocusIn: false,
      rootNode: (emblaRoot) => emblaRoot.parentElement,
    }),
  ];
});

const syncSelected = (api: EmblaCarouselType) => {
  selectedIndex.value = api.selectedScrollSnap();
};

watch(
  emblaApi,
  (api) => {
    if (!api) return;
    syncSelected(api);
    api.on('select', syncSelected).on('reInit', syncSelected);
  },
  { immediate: true },
);

// Keyboard focus anywhere inside (slides, arrows, dots) pauses autoplay.
const onFocusIn = () => {
  hasFocusWithin.value = true;
  autoplay()?.stop();
};

const onFocusOut = (event: FocusEvent) => {
  const gallery = event.currentTarget as HTMLElement;
  if (gallery.contains(event.relatedTarget as Node | null)) return;
  hasFocusWithin.value = false;
  if (!isHovered.value) autoplay()?.play();
};

// Restart the timer after manual navigation (relevant for touch taps on
// dots; with a mouse or focus inside, autoplay is already paused).
const afterManualNav = () => {
  if (!isHovered.value && !hasFocusWithin.value) autoplay()?.reset();
};

const goPrev = () => {
  emblaApi.value?.scrollPrev();
  afterManualNav();
};

const goNext = () => {
  emblaApi.value?.scrollNext();
  afterManualNav();
};

const goTo = (index: number) => {
  emblaApi.value?.scrollTo(index);
  afterManualNav();
};
</script>

<style scoped>
h2,
h3,
p {
  margin-top: 0;
}

h2 {
  color: var(--color-heading);
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.08;
  letter-spacing: -0.055em;
}

h3 {
  margin-bottom: 16px;
  color: var(--color-heading);
  font-size: clamp(1.75rem, 3vw, 2.4rem);
  line-height: 1.1;
  letter-spacing: -0.04em;
}

.gallery {
  position: relative;
}

/* The viewport bleeds by --gallery-bleed on each side so the frame shadow
   is not clipped; slides add it back as padding to stay container-aligned. */
.gallery-viewport {
  --gallery-bleed: 12px;

  overflow: hidden;
  margin: -16px calc(-1 * var(--gallery-bleed)) 0;
  padding: 16px 0 36px;
  cursor: grab;
}

.gallery-viewport:active {
  cursor: grabbing;
}

.gallery-track {
  display: flex;
  touch-action: pan-y pinch-zoom;
}

.gallery-slide {
  flex: 0 0 100%;
  min-width: 0;
  padding: 0 var(--gallery-bleed);
}

.frame {
  display: grid;
  grid-template-columns: 2fr 1fr;
  overflow: hidden;
  height: 100%;
  border: 1px solid var(--color-border);
  border-radius: 28px;
  background: var(--color-surface-soft);
  box-shadow: 0 18px 30px var(--color-shadow);
}

/* Screenshots are 16:9 and always shown at full width, never cropped
   sideways; if the text column is taller, the card background shows below
   the image. */
.frame-shot {
  overflow: hidden;
  aspect-ratio: 16 / 9;
}

.frame-shot img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0 28px 28px 0;
  user-select: none;
}

.frame-body {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 36px 36px 40px;
}

.frame-description {
  margin-bottom: 0;
  color: var(--color-muted);
}

.frame-stack {
  display: grid;
  gap: 4px;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
  color: var(--color-muted);
  font-size: 0.8rem;
}

.frame-cta {
  gap: 8px;
  align-self: flex-start;
  margin-top: 28px;
}

.frame-cta-icon {
  width: 18px;
  height: 18px;
  fill: currentColor;
  transition: transform 0.2s ease;
}

.frame-cta:hover .frame-cta-icon,
.frame-cta:focus-visible .frame-cta-icon {
  transform: translateX(4px);
}

.frame-cta:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 4px;
}

/* Arrows exist only for hover-capable fine pointers (desktop); touch devices
   navigate by swipe and dots. */
.gallery-arrow {
  display: none;
}

@media (hover: hover) and (pointer: fine) {
  .gallery-arrow {
    position: absolute;
    top: calc(50% - 10px);
    z-index: 1;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 1px solid var(--color-border);
    border-radius: 50%;
    background: var(--color-surface);
    box-shadow: 0 10px 24px var(--color-shadow);
    color: var(--color-heading);
    cursor: pointer;
    opacity: 0;
    transform: translateY(-50%);
    transition:
      opacity 0.2s ease,
      color 0.2s ease;
  }

  .gallery-arrow svg {
    width: 20px;
    height: 20px;
    fill: currentColor;
  }

  .gallery-arrow-prev {
    left: 16px;
  }

  .gallery-arrow-prev svg {
    transform: scaleX(-1);
  }

  .gallery-arrow-next {
    right: 16px;
  }

  .gallery:hover .gallery-arrow,
  .gallery:focus-within .gallery-arrow {
    opacity: 1;
  }

  .gallery-arrow:hover {
    color: var(--color-primary);
  }

  .gallery-arrow:focus-visible {
    outline: 3px solid var(--color-primary);
    outline-offset: 3px;
  }
}

.gallery-dots {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: -12px;
}

.gallery-dot {
  width: 10px;
  height: 10px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--color-primary-soft);
  cursor: pointer;
  transition:
    width 0.25s ease,
    background 0.25s ease;
}

.gallery-dot.is-active {
  width: 28px;
  background: var(--color-primary);
}

.gallery-dot:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 3px;
}

/* Narrow desktops: the 16:9 screenshot gets shorter than the text column,
   so the text is compacted to keep the screenshot at full frame height. */
@media (min-width: 861px) and (max-width: 1140px) {
  h3 {
    margin-bottom: 10px;
    font-size: 1.4rem;
  }

  .frame-body {
    padding: 18px 24px;
  }

  .frame-description {
    font-size: 0.9rem;
    line-height: 1.45;
  }

  .frame-stack {
    gap: 0;
    margin-top: 10px;
    line-height: 1.45;
  }

  .frame-cta {
    min-height: 40px;
    margin-top: 16px;
    padding: 0 16px;
    font-size: 0.9rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gallery-arrow,
  .gallery-dot,
  .frame-cta-icon {
    transition: none;
  }

  .frame-cta:hover .frame-cta-icon,
  .frame-cta:focus-visible .frame-cta-icon {
    transform: none;
  }
}

@media (max-width: 860px) {
  .frame {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr;
  }

  .frame-shot img {
    border-radius: 0 0 28px 28px;
  }

  .frame-body {
    justify-content: flex-start;
    padding: 24px 28px 28px;
  }

  .frame-cta {
    margin-top: auto;
  }

  /* Mobile: stack back on one line, " · "-separated. */
  .frame-stack {
    display: flex;
    flex-wrap: wrap;
    gap: 0 0.35em;
    margin-bottom: 24px;
  }

  /* Separator sticks to the end of the previous item, so a wrapped line
     never starts with it. */
  .frame-stack li:not(:last-child)::after {
    content: '\00a0·';
  }
}

@media (max-width: 520px) {
  .frame-body {
    padding: 20px 24px 24px;
  }

  .frame-cta {
    align-self: stretch;
  }
}
</style>
