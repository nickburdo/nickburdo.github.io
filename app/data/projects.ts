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
    slug: 'emergency-center',
    title: 'Emergency Dispatch Center',
    summary:
      'A map-based dispatch center for a water utility: emergency requests come from an external ERP or are created by a dispatcher, assigned to repair crews, and status changes flow back to the ERP.',
    stack: [
      'React 19',
      'TypeScript',
      'ArcGIS Maps SDK',
      'Calcite',
      'Fastify',
      'PostgreSQL + PostGIS',
      'Docker',
      'Cloudflare Workers',
      'Render',
      'Neon',
    ],
    screenshots: [
      {
        src: '/data/projects/emergency-center/dispatcher-map.jpg',
        featured: true,
        alt: 'Dispatcher map with requests and pipeline network',
        caption:
          'Dispatcher map: network points and pipeline lines, request markers by status, and the request list with filters and ERP demo controls.',
      },
      {
        src: '/data/projects/emergency-center/request-assigned.jpg',
        alt: 'Request assigned to a repair crew',
        caption:
          'A pipe burst request on the map, assigned to a crew, with priority, source ERP id and status controls.',
      },
      {
        src: '/data/projects/emergency-center/sync-log.jpg',
        alt: 'ERP synchronization log',
        caption:
          'Admin sync log: direction, channel (pull or webhook), ERP id, result and the raw JSON of every exchange.',
      },
    ],
    implemented: [
      'Dispatcher map with point and pipeline-line layers, area selection, filters and real-time updates over SSE.',
      'Request lifecycle: create on the map or on a pipe, assign and unassign crews, crews move requests through "in progress" → "done".',
      'Roles: dispatcher, crew (sees only its own requests, mobile layout) and admin (network objects editor, users, sync log).',
      'Two-way integration with a fake, deliberately unstable ERP: field mapping, retries, HMAC-signed webhooks and periodic pull.',
      'Public demo mode with one-click sign-in and on-demand ERP events.',
    ],
    technicalDecisions: [
      'Transactional Outbox: request changes and integration events commit in one transaction; a worker retries with exponential backoff and an Idempotency-Key.',
      '"ERP wins" conflict rule with version checks; conflicts are resolved automatically and recorded in the sync log.',
      'PostGIS geometry for both points and pipeline segments (LineString); requests on a pipe snap to the closest point.',
      'Node 24 runs TypeScript directly (type stripping) — no build step for the backend; tsc only for type checks.',
      'Free hosting: Cloudflare Worker serves the frontend and proxies the API, backend on Render, database on Neon.',
    ],
    lessonsLearned:
      "Integrating with a system you don't control is mostly about failure modes: retries, idempotency and version conflicts shaped the design more than the happy path. I also got hands-on with PostGIS and the ArcGIS Maps SDK web components.",
    links: [
      {
        label: 'Live Demo',
        href: 'https://emergency-center-demo.nick-burdo.workers.dev',
      },
    ],
  },
  {
    slug: 'sensors-reader',
    title: 'Pressure Sensors',
    summary:
      'A mobile-first PWA for reading pressure sensors. Data is simulated in the browser for now; the architecture lets a real source (MQTT, WebSocket, BLE, Modbus via a gateway) be plugged in by changing a single module.',
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'vite-plugin-pwa',
      'SVG charts',
      'Vercel',
    ],
    screenshots: [
      {
        src: '/data/projects/sensors-reader/sensor-list.jpg',
        featured: true,
        alt: 'Sensor list with live values and sparklines',
        caption:
          'Sensor list: current value, status and a 5-minute sparkline for each sensor, with a status summary and unit switch.',
      },
      {
        src: '/data/projects/sensors-reader/sensor-live.jpg',
        alt: 'Sensor screen with a live chart',
        caption:
          'Sensor screen: live chart with threshold line and zones, min / avg / max and time spent in each status.',
      },
      {
        src: '/data/projects/sensors-reader/history.jpg',
        alt: 'Sensor history for a period',
        caption:
          'History for a period: static chart with thresholds, status breakdown, alarm count and time without connection.',
      },
    ],
    implemented: [
      'Sensor list with current value, status and a 5-minute sparkline per sensor.',
      'Sensor screen with a live chart (5 min / 15 min / 1 h), threshold zones, value at the pointer, min / avg / max and time in each status.',
      'Threshold settings with chart preview, order validation and reset to defaults, saved on the device.',
      'History for a period (up to 30 days) with spikes, gaps, alarm count and time without connection.',
      'Installable PWA that works offline, including direct links to a sensor.',
    ],
    technicalDecisions: [
      'The UI talks only to a SensorDataSource interface; swapping the simulator for real hardware is a one-line change.',
      'Deterministic simulator: a value is a function of (sensor, time), so history for any period is computed on the fly and matches the live stream.',
      "Statuses and thresholds live in the domain layer, not in the data source — a real sensor doesn't know thresholds.",
      'History queries return per-bucket min / max / avg / coverage, matching a time-series database query; stale requests are cancelled with AbortSignal.',
      'Charts are hand-written SVG — no charting library.',
    ],
    lessonsLearned:
      'Designing the data source contract first made the UI independent of where the data comes from. Building charts without a library taught me how much detail goes into gaps, spikes and touch interaction on small screens.',
    links: [{ label: 'Live Demo', href: 'https://sensors-reader.vercel.app' }],
  },
  {
    slug: 'livedesk',
    title: 'LiveDesk',
    summary:
      'A real-time support desk: a live queue of customer calls and chats for a supervisor and operators, with automatic or manual assignment. The same desk engine runs behind a NestJS WebSocket server or entirely in the browser in demo mode.',
    stack: [
      'Angular 22',
      'NgRx 22',
      'TypeScript',
      'Angular CDK',
      'NestJS 12',
      'WebSocket',
      'Nx 24',
      'zod 4',
      'Vitest 4',
    ],
    screenshots: [
      {
        src: '/data/projects/livedesk/queue-supervisor.jpg',
        featured: true,
        alt: 'Supervisor view of the live ticket queue',
        caption:
          'Supervisor view in Manual mode: waiting tickets with priority, waiting time and SLA bars, tickets in progress and operator statuses.',
      },
      {
        src: '/data/projects/livedesk/operator-desk.jpg',
        alt: 'Operator desk with the current ticket',
        caption:
          'Operator desk: the current ticket with a close button and status switch, above the shared live queue.',
      },
      {
        src: '/data/projects/livedesk/auto-assignment.jpg',
        alt: 'Supervisor view in Auto assignment mode',
        caption:
          'Auto mode: the server assigns waiting tickets to free operators as they come in.',
      },
    ],
    implemented: [
      'Live queue of calls and chats: tickets arrive, wait, get assigned and close in real time; waiting times tick every second and a bar on each card fills up towards the SLA threshold.',
      'Auto mode, where the server assigns tickets to free operators, and Manual mode, where the supervisor assigns them from a menu.',
      'Operator desk: the current ticket, closing it, and status switching — online, on break, offline.',
      'Connection awareness: a Connected / Reconnecting… indicator, actions turned off while offline, reconnection with exponential backoff.',
      'Demo mode: the whole desk runs in the browser with simulated customers and operators.',
    ],
    technicalDecisions: [
      'One framework-free desk engine shared by the NestJS gateway and the in-browser demo, behind one SocketTransport interface chosen by dependency injection — both modes behave the same.',
      'The server is the source of truth: a click sends a command, and the screen changes only when the resulting event comes back; a snapshot on every connect fully replaces the client state.',
      'Typed, validated contract: commands and events are zod discriminated unions with inferred TypeScript types; every incoming message is parsed from unknown, invalid ones are dropped.',
      'Native WebSocket (@nestjs/platform-ws), no Socket.IO; reconnection with exponential backoff written by hand and covered by tests.',
      'Zoneless Angular: everything on screen is a signal, components read the NgRx store through selectSignal().',
      'Nx monorepo with module boundaries enforced by tags; time, randomness and timers are injected, so no test depends on the real clock.',
    ],
    lessonsLearned:
      'Making the server the only source of truth — commands out, events in — kept the UI simple and let the in-browser demo behave exactly like the real server. Injecting time and randomness turned a real-time app into something I could test without flaky timers.',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/nickburdo/livedesk',
      },
    ],
  },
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
      'A personal health tracking application for monitoring blood glucose, blood pressure, weight, and symptoms with simple visual trends and quick daily data entry. Data is stored in a shared REST API (Platform API); guests see read-only demo data, signed-in users manage only their own.',
    stack: [
      'Nuxt 4',
      'Vue 3',
      'TypeScript',
      'Nuxt UI',
      'Platform API (Hono, Cloudflare Workers, D1)',
      'Cloudflare Pages',
    ],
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
      'Sign-in with username and password or Google: guests browse read-only demo data, users see and edit only their own records.',
      'CSV export for every metric, plus light and dark themes.',
    ],
    technicalDecisions: [
      'Used Nuxt 4 and TypeScript to keep the codebase simple and maintainable.',
      'Preferred lightweight SVG charts instead of heavy chart libraries.',
      'Organized features into independent modules to reduce coupling.',
      'Focused on mobile usability and fast repeat interactions.',
      'Data lives in Platform API — a separate, reusable REST backend (Hono on Cloudflare Workers, D1, Drizzle ORM) shared with other frontends; the app itself is a static site on Cloudflare Pages.',
    ],
    lessonsLearned:
      'This project reinforced the importance of calm UX and consistency in habit-oriented applications. I learned that reducing friction during data entry is often more valuable than adding more features.',
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/nickburdo/health-monitor',
      },
      { label: 'Live Demo', href: 'https://health-monitor-new.pages.dev/' },
      {
        label: 'Platform API on GitHub',
        href: 'https://github.com/nickburdo/platform-api',
      },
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
