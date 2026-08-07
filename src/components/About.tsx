import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { site } from "@/lib/site";

const FACTS = [
  { k: "based_in", v: site.location },
  { k: "focus", v: "APIs, data modelling, payments" },
  { k: "daily_drivers", v: "NestJS · Prisma · Postgres · Docker" },
  { k: "also_ship", v: "Next.js dashboards, Flutter apps" },
  { k: "status", v: "available for freelance work" },
] as const;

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
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-tag-bg px-3.5 py-1.5 font-mono text-xs text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              open to freelance work
            </div>

            <div className="space-y-5 text-[1.05rem] leading-relaxed text-muted">
              <p>
                I&apos;m a backend-focused full-stack developer. Most of my work
                is the unglamorous kind that decides whether a product survives
                its first thousand users: schema design, auth, billing,
                background jobs, and deploys that don&apos;t need babysitting.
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
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            {/* terminal chrome */}
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 font-mono text-[0.7rem] text-muted-2">
                ~/about.json
              </span>
            </div>

            {/* terminal body */}
            <div className="p-6 font-mono text-[0.82rem] leading-[1.9]">
              <p className="text-muted-2">{"{"}</p>
              {FACTS.map((f, i) => (
                <p key={f.k} className="pl-4">
                  <span className="text-accent">&quot;{f.k}&quot;</span>
                  <span className="text-muted-2">: </span>
                  <span className="text-headline">&quot;{f.v}&quot;</span>
                  {i < FACTS.length - 1 && (
                    <span className="text-muted-2">,</span>
                  )}
                </p>
              ))}
              <p className="text-muted-2">
                {"}"}
                <span className="ml-1 inline-block h-[1em] w-[0.5em] translate-y-[2px] animate-pulse bg-accent/70 align-middle" />
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
