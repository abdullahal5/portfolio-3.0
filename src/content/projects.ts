export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  role: string;
  year: string;
  stack: readonly string[];
  metrics: readonly { label: string; value: string }[];
  featured: boolean;
  repo?: string;
  live?: string;
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "ledgerflow-billing-api",
    title: "LedgerFlow",
    tagline: "Multi-tenant billing API with Stripe + PayPal",
    summary:
      "A NestJS billing engine handling subscriptions, proration, dunning and webhook replay for 4k+ tenants. Idempotent payment writes backed by Postgres advisory locks.",
    role: "Backend architecture & implementation",
    year: "2025",
    stack: [
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Stripe",
      "PayPal",
      "Redis",
      "Docker",
    ],
    metrics: [
      { label: "p95 latency", value: "84ms" },
      { label: "Webhook success", value: "99.98%" },
      { label: "Tenants", value: "4,200" },
    ],
    featured: true,
  },
  {
    slug: "fleetpulse-realtime-dashboard",
    title: "FleetPulse",
    tagline: "Realtime logistics dashboard for 1,200 vehicles",
    summary:
      "Event-driven ingestion pipeline streaming GPS telemetry into TimescaleDB, with a Next.js dashboard rendering live routes and SLA breach alerts.",
    role: "Full-stack lead",
    year: "2025",
    stack: [
      "Next.js",
      "NestJS",
      "TimescaleDB",
      "WebSockets",
      "Docker",
      "Linux",
    ],
    metrics: [
      { label: "Events/day", value: "18M" },
      { label: "Ingest lag", value: "<400ms" },
      { label: "Uptime", value: "99.95%" },
    ],
    featured: true,
  },
  {
    slug: "medisync-clinic-suite",
    title: "MediSync",
    tagline: "Clinic management suite with offline-first Flutter app",
    summary:
      "Appointment, prescription and inventory modules with role-based access. The Flutter app syncs conflict-free using a versioned outbox queue.",
    role: "Backend + mobile",
    year: "2024",
    stack: ["Flutter", "NestJS", "PostgreSQL", "Prisma", "Docker"],
    metrics: [
      { label: "Clinics live", value: "37" },
      { label: "Offline sync conflicts", value: "0.2%" },
      { label: "Manual entry cut", value: "-63%" },
    ],
    featured: true,
  },
  {
    slug: "cartwright-headless-commerce",
    title: "Cartwright",
    tagline: "Headless commerce backend with 300ms cold cart",
    summary:
      "Catalog, cart and checkout services with a normalized pricing engine, plus a webhook bus for ERP sync.",
    role: "Backend engineer",
    year: "2024",
    stack: ["NestJS", "PostgreSQL", "Redis", "Stripe", "Next.js"],
    metrics: [
      { label: "Checkout conv.", value: "+11%" },
      { label: "Cart TTFB", value: "300ms" },
    ],
    featured: false,
  },
  {
    slug: "sentinel-audit-log",
    title: "Sentinel",
    tagline: "Tamper-evident audit logging service",
    summary:
      "Append-only hash-chained audit trail with signed exports, built for a fintech compliance requirement.",
    role: "Solo build",
    year: "2024",
    stack: ["NestJS", "PostgreSQL", "Prisma", "Docker", "Linux"],
    metrics: [
      { label: "Writes/sec", value: "9,400" },
      { label: "Audit findings", value: "0" },
    ],
    featured: false,
  },
  {
    slug: "deploybox-ci-runner",
    title: "DeployBox",
    tagline: "Self-hosted CI runner on bare-metal Linux",
    summary:
      "Docker-in-Docker job runner with cached layers and per-branch preview environments behind Caddy.",
    role: "Infrastructure",
    year: "2023",
    stack: ["Docker", "Linux", "Caddy", "Node.js"],
    metrics: [
      { label: "Build time", value: "-58%" },
      { label: "Hosting cost", value: "-$340/mo" },
    ],
    featured: false,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const getProject = (slug: string) =>
  PROJECTS.find((p) => p.slug === slug);
