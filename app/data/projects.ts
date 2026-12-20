export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
  featured?: boolean;
};

export type ProjectItem = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  screenshots: ProjectScreenshot[];
  implemented: string[];
  technicalDecisions: string[];
  lessonsLearned: string;
  links: ProjectLink[];
};

export const projects: ProjectItem[] = [
  {
    slug: 'job-tracker',
    title: 'Job Tracker',
    summary:
      'A personal application management tool designed to organize vacancies, track interview stages, and maintain a clear overview of the hiring pipeline.',
    stack: ['Nuxt 4', 'Vue 3', 'TypeScript', 'IndexDB'],
    screenshots: [
      {
        src: '/data/projects/job-tracker/dashboard.jpg',
        featured: true,
        alt: 'Job search overview dashboard',
        caption:
          'Overview dashboard with application statistics, follow-up queue, and recent activity.',
      },
      {
        src: '/data/projects/job-tracker/analytics.jpg',
        alt: 'Application stage analytics',
        caption:
          'Stage distribution and pipeline analytics showing progress across the hiring process.',
      },
      {
        src: '/data/projects/job-tracker/applications.jpg',
        alt: 'Applications list with filters and search',
        caption:
          'Applications table with search, status filters, interview stages, and follow-up dates.',
      },
    ],
    implemented: [
      'Created CRUD flows for managing job applications and interview stages.',
      'Added filtering, sorting, and search capabilities for fast navigation.',
      'Implemented notes, salary ranges, follow-up dates, and metadata for each application.',
      'Built dashboard widgets to visualize the current state of the job search process.',
      'Added demo mode and role-based access with Supabase authentication.',
    ],
    technicalDecisions: [
      'Chose Nuxt 4 and TypeScript for maintainability and type safety.',
      'Used Prisma with PostgreSQL to keep the data layer simple and scalable.',
      'Implemented Row Level Security policies in Supabase to separate demo and authenticated users.',
      'Structured API handlers and UI components to simplify future feature additions.',
      'Focused on responsive layouts and quick interactions for everyday use.',
    ],
    lessonsLearned:
      'Building productivity tools taught me how important information architecture is. I gained practical experience with Prisma migrations, Supabase authentication, Row Level Security, and designing CRUD-heavy interfaces that remain responsive and easy to navigate.',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/nickburdo/job-tracker',
      },
      { label: 'Live Demo', href: 'https://job-tracker-new.pages.dev/' },
    ],
  },
  {
    slug: 'health-monitor',
    title: 'Health Monitor',
    summary:
      'A personal health tracking application for monitoring blood glucose, blood pressure, weight, and symptoms with simple visual trends and quick daily data entry.',
    stack: ['Nuxt 4', 'Vue 3', 'TypeScript', 'IndexDB'],
    screenshots: [
      {
        src: '/data/projects/health-monitor/dashboard.jpg',
        featured: true,
        alt: 'Health summary dashboard',
        caption:
          'Dashboard showing recent readings, summary cards, and trend charts for key health metrics.',
      },
      {
        src: '/data/projects/health-monitor/glucose.jpg',
        alt: 'Blood glucose trends and history',
        caption:
          'Blood glucose tracking with fasting and post-meal measurements visualized over time.',
      },
      {
        src: '/data/projects/health-monitor/symptoms.jpg',
        alt: 'Symptoms history and frequency',
        caption:
          'Symptom frequency overview and detailed history for the selected period.',
      },
    ],
    implemented: [
      'Added separate tracking flows for glucose, blood pressure, weight, and symptoms.',
      'Built dashboards with charts and statistics for different periods.',
      'Implemented quick-entry forms optimized for frequent use.',
      'Added filtering and historical views for long-term tracking.',
      'Prepared the application as a Progressive Web App for mobile devices.',
    ],
    technicalDecisions: [
      'Used Nuxt 4 and TypeScript to keep the codebase simple and maintainable.',
      'Preferred lightweight SVG charts instead of heavy chart libraries.',
      'Organized features into independent modules to reduce coupling.',
      'Focused on mobile usability and fast repeat interactions.',
      'Designed data structures to support future extensions without major refactoring.',
    ],
    lessonsLearned:
      'This project reinforced the importance of calm UX and consistency in habit-oriented applications. I learned that reducing friction during data entry is often more valuable than adding more features.',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/nickburdo/health-monitor',
      },
      { label: 'Live Demo', href: 'https://health-monitor-new.pages.dev/' },
    ],
  },
  {
    slug: 'booking-demo',
    title: 'Booking Demo',
    summary:
      'A demo website for a fictional coffee shop, built step by step to learn how online table booking and prepayment work end to end.',
    stack: [
      'Nuxt 4',
      'Vue 3',
      'TypeScript',
      'Express',
      'Cloudflare Workers',
      'D1',
      'Workers AI',
      'Stripe',
    ],
    screenshots: [
      {
        src: '/data/projects/booking-demo/booking-form.jpg',
        alt: 'Table booking form with free times',
        caption:
          'Booking form: pick a day and guests, choose a free time, leave contacts.',
      },
      {
        src: '/data/projects/booking-demo/admin.jpg',
        alt: 'Admin reservations list',
        caption:
          'Admin area with reservations by day, status filters, and confirm or cancel actions.',
      },
      {
        src: '/data/projects/booking-demo/ai-chat.jpg',
        featured: true,
        alt: 'Chat panel with scripted and AI tabs',
        caption:
          'Chat panel with scripted and AI tabs; the AI only proposes, the guest confirms.',
      },
    ],
    implemented: [
      'Landing page with menu, opening hours and map in English, Russian and Ukrainian.',
      'Booking API with availability, create, view and cancel; double booking is prevented by the database.',
      'Booking form with a Turnstile bot check, a private reservation page, and Telegram notifications to the owner.',
      'Admin area to confirm, cancel or mark no-shows, with a public demo login and masked guest data.',
      'Scripted chat and an AI chat (Workers AI) that books, finds and cancels reservations through the same services.',
      'Pre-order with 20% off prepayment on Stripe Checkout in test mode, with automatic refunds on cancellation.',
    ],
    technicalDecisions: [
      "Each reservation's slots are written in one D1 transaction, so concurrent bookings cannot overlap.",
      'The AI only proposes an action: nothing happens until the guest confirms a summary written by the server.',
      "Prices come from the menu on the server, and payment status comes from Stripe's signed webhook.",
      'Rate limits on booking, login and chat endpoints.',
      'Built in versions v1–v7, each with its own plan and ADRs.',
    ],
    lessonsLearned:
      'Building booking end to end showed that the hard parts are not the form but the rules around it: concurrency, cancellations, refunds, and keeping an AI assistant from acting on its own.',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/nickburdo/booking-demo',
      },
      {
        label: 'Live Demo',
        href: 'https://booking-demo-web.nick-burdo.workers.dev/',
      },
    ],
  },
];

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

// Previous/next project in list order, wrapping around at both ends (same
// circular order as the home gallery).
export const getAdjacentProjects = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return null;

  const count = projects.length;
  return {
    previous: projects[(index - 1 + count) % count]!,
    next: projects[(index + 1) % count]!,
  };
};
