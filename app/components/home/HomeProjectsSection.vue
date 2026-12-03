<template>
  <section id="projects" class="section">
    <div class="container">
      <div class="section-heading">
        <p class="eyebrow">Featured work</p>
        <h2>Projects</h2>
      </div>

      <div class="cards-grid">
        <article v-for="project in projects" :key="project.title" class="card">
          <h3>{{ project.title }}</h3>
          <p class="card-stack">{{ project.stack }}</p>
          <p>{{ project.description }}</p>
          <NuxtLink :to="project.link" class="card-link">View project</NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { getProjectBySlug } from '~/data/projects';

// Stack is sourced from data/projects.ts to avoid drifting from the
// project detail pages; only the short marketing blurb is home-specific.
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

  return {
    title: project.title,
    stack: project.stack.join(' / '),
    description,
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
  min-height: 260px;
  flex-direction: column;
  padding: 28px;
  border: 1px solid var(--color-border);
  border-radius: 28px;
  background: var(--color-surface-soft);
  box-shadow: 0 24px 70px var(--color-shadow);
}

.card-stack {
  margin-bottom: 18px;
  color: var(--color-primary);
  font-size: 0.92rem;
  font-weight: 800;
}

.card p:not(.card-stack) {
  color: var(--color-muted);
}

.card-link {
  margin-top: auto;
  color: var(--color-heading);
  font-weight: 800;
  text-decoration: none;
}

.card-link:hover {
  color: var(--color-primary);
}

@media (max-width: 860px) {
  .cards-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .card {
    padding: 24px;
  }
}
</style>
