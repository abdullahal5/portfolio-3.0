import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { site } from "@/lib/site";

const FACTS = [
  { k: "Based in", v: site.location },
  { k: "Focus", v: "APIs, data modelling, payments" },
  { k: "Daily drivers", v: "NestJS · Prisma · Postgres · Docker" },
  { k: "Also ship", v: "Next.js dashboards, Flutter apps" },
];

export default function About() {
  return (
    <Section id="about">
      <SectionHeading
        index="01"
        label="About"
        title="I build the part users"
        accent="never see."
      />
      <div className="grid gap-12 md:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-muted">
            <p>
              I&apos;m a backend-focused full-stack developer. Most of my work
              is the unglamorous kind that decides whether a product survives
              its first thousand users: schema design, auth, billing, background
              jobs, and deploys that don&apos;t need babysitting.
            </p>
            <p>
              I work in{" "}
              <strong className="font-medium text-headline">
                NestJS + PostgreSQL + Prisma
              </strong>
              , ship dashboards in Next.js, mobile clients in Flutter, and run
              it all on Linux with Docker. Stripe and PayPal integrations are
              routine.
            </p>
            <p>
              I write tests around money and tenancy, document endpoints, and
              hand over repos a stranger can run with one command.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="divide-y divide-border rounded-2xl border border-border bg-surface p-6">
            {FACTS.map((f) => (
              <div
                key={f.k}
                className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0"
              >
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted-2">
                  {f.k}
                </dt>
                <dd className="text-sm text-headline">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
