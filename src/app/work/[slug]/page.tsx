import { getProject, PROJECTS } from "@/content/projects";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Not found", robots: { index: false } };
  return {
    title: `${project.title} — ${project.tagline}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/work/${project.slug}`,
      title: `${project.title} — ${project.tagline}`,
      description: project.summary,
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 pb-28 pt-40">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {project.year} · {project.role}
      </p>
      <h1 className="mt-4 font-display text-5xl text-headline">
        {project.title}
      </h1>
      <p className="mt-3 text-xl text-accent">{project.tagline}</p>
      <p className="mt-8 leading-relaxed text-muted">{project.summary}</p>

      <dl className="mt-12 grid gap-6 sm:grid-cols-3">
        {project.metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-3xl border border-white/[0.07] p-6"
          >
            <dd className="font-mono text-2xl text-headline">{m.value}</dd>
            <dt className="mt-1 text-xs text-muted">{m.label}</dt>
          </div>
        ))}
      </dl>

      <h2 className="mt-16 font-display text-2xl text-headline">Stack</h2>
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <li
            key={s}
            className="rounded-full border border-white/[0.08] px-3 py-1.5 font-mono text-xs text-headline/80"
          >
            {s}
          </li>
        ))}
      </ul>
    </main>
  );
}
