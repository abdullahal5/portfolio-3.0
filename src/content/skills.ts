export const SKILL_GROUPS = [
  {
    title: "Backend",
    caption: "Where I do my best work",
    items: [
      "NestJS",
      "Node.js",
      "REST & OpenAPI",
      "WebSockets",
      "Queues & Cron",
      "Auth / RBAC",
    ],
  },
  {
    title: "Data",
    caption: "Modelling and query tuning",
    items: [
      "PostgreSQL",
      "Prisma",
      "Migrations",
      "Indexing",
      "Redis",
      "TimescaleDB",
    ],
  },
  {
    title: "Frontend & Mobile",
    caption: "Shipping the whole product",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Flutter",
      "Dart",
    ],
  },
  {
    title: "Infra & Payments",
    caption: "Deploy, monitor, get paid",
    items: ["Docker", "Linux", "CI/CD", "Nginx / Caddy", "Stripe", "PayPal"],
  },
] as const;
