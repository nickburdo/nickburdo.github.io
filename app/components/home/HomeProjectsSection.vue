<template>
  <section id="projects" class="section">
    <div class="container">
      <div class="section-heading">
        <p class="eyebrow">Featured work</p>
        <h2>Projects</h2>
      </div>

      <div class="cards-grid">
        <NuxtLink
          v-for="project in projects"
          :key="project.title"
          :to="project.link"
          class="card"
        >
          <div v-if="project.image" class="card-shot">
            <img :src="project.image" alt="" loading="lazy" />
          </div>
          <div class="card-body">
            <h3>{{ project.title }}</h3>
            <p class="card-description">{{ project.description }}</p>
            <p class="card-stack">{{ project.stack }}</p>
            <span class="card-cta">
              View project
              <svg class="card-cta-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M5 11h11.2L13 7.8 14.4 6.4 20.4 12.4 14.4 18.4 13 17l3.2-3.2H5z"
                />
              </svg>
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { getProjectBySlug } from '~/data/projects';

// Stack and screenshot are sourced from data/projects.ts to avoid drifting
// from the project detail pages; only the short marketing blurb is
// home-specific.
const cardCopy = [
  {
    slug: 'job-tracker',
    description:
      'Application tracking tool with authentication, demo mode and row-level security.',
  },
  {
    slug: 'health-monitor',
    description:
      'Personal health metrics tracker with quick input, filters and lightweight visual reports.',
  },
  {
    slug: 'booking-demo',
    description:
      'Coffee shop table booking end to end: form, admin, scripted and AI chat, Stripe test prepayment.',
  },
] as const;

const projects = cardCopy.map(({ slug, description }) => {
  const project = getProjectBySlug(slug);
  if (!project) {
    throw new Error(`Unknown project slug in HomeProjectsSection: ${slug}`);
  }

  // Same rule as the project detail page: featured screenshot, else first.
  const screenshot =
    project.screenshots.find((shot) => shot.featured) ?? project.screenshots[0];

  return {
    title: project.title,
    stack: project.stack.join(' · '),
    description,
    image: screenshot?.src,
    link: `/projects/${project.slug}`,
  };
});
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
  margin-bottom: 10px;
  color: var(--color-heading);
  font-size: 1.25rem;
  line-height: 1.25;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 28px;
  background: var(--color-surface-soft);
  box-shadow: 0 24px 70px var(--color-shadow);
  color: inherit;
  text-decoration: none;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.card:hover {
  border-color: var(--color-primary-shadow);
  box-shadow: 0 30px 80px var(--color-avatar-shadow);
  transform: translateY(-4px);
}

.card:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 4px;
}

.card-shot {
  overflow: hidden;
  aspect-ratio: 16 / 10;
  border-bottom: 1px solid var(--color-border);
}

.card-shot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top left;
  transition: transform 0.4s ease;
}

.card:hover .card-shot img {
  transform: scale(1.03);
}

.card-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 22px 28px 26px;
}

.card-description {
  margin-bottom: 0;
  color: var(--color-muted);
}

.card-stack {
  margin: 14px 0 0;
  color: var(--color-muted);
  font-size: 0.8rem;
}

.card-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-top: 20px;
  color: var(--color-heading);
  font-weight: 800;
}

.card:hover .card-cta,
.card:focus-visible .card-cta {
  color: var(--color-primary);
}

.card-cta-icon {
  width: 18px;
  height: 18px;
  fill: currentColor;
  transition: transform 0.2s ease;
}

.card:hover .card-cta-icon,
.card:focus-visible .card-cta-icon {
  transform: translateX(4px);
}

@media (prefers-reduced-motion: reduce) {
  .card,
  .card-shot img,
  .card-cta-icon {
    transition: none;
  }

  .card:hover,
  .card:hover .card-shot img,
  .card:hover .card-cta-icon,
  .card:focus-visible .card-cta-icon {
    transform: none;
  }
}

@media (max-width: 860px) {
  .cards-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .card-body {
    padding: 20px 24px 24px;
  }
}
</style>
