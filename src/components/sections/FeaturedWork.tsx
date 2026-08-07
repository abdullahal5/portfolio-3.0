import Link from "next/link";
import ProjectCard from "@/components/ui/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import { FEATURED_PROJECTS } from "@/content/projects";

export default function FeaturedWork() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          01 — Selected work
        </p>
        <h2 className="mt-4 font-display text-4xl text-headline md:text-5xl">
          Three systems, three hard constraints
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {FEATURED_PROJECTS.map((project, i) => (
          <Reveal as="article" key={project.slug} delay={i * 0.1}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <Link
          href="/work"
          className="mt-12 inline-flex items-center gap-2 rounded-full border border-white/[0.1] px-6 py-3 text-sm text-headline transition-colors hover:border-accent hover:text-accent"
        >
          View all {6} projects →
        </Link>
      </Reveal>
    </section>
  );
}
