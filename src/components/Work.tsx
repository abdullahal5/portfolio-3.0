import type { Metadata } from "next";
import ProjectCard from "@/components/ui/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import { PROJECTS } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work — Backend systems, APIs & dashboards",
  description:
    "Case studies from six production systems: multi-tenant billing, realtime logistics telemetry, offline-first clinic apps, headless commerce and audit logging.",
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    url: "/work",
    title: "Work — Backend systems, APIs & dashboards",
    description:
      "Six production systems built with NestJS, PostgreSQL, Next.js and Flutter.",
  },
  twitter: { card: "summary_large_image" },
};

export default function WorkPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title,
      url: `https://yourdomain.com/work/${p.slug}`,
    })),
  };

  return (
    <main className="mx-auto max-w-6xl px-6 pb-28 pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Archive
        </p>
        <h1 className="mt-4 font-display text-5xl text-headline md:text-6xl">
          All work
        </h1>
        <p className="mt-5 max-w-2xl text-muted">
          Every project below shipped to production. Numbers are measured, not
          estimated.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-5 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <Reveal as="article" key={p.slug} delay={(i % 2) * 0.08}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </main>
  );
}
