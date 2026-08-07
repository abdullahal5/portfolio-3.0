import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/content/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block h-full rounded-3xl border border-white/[0.07] bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl text-headline">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-accent">{project.tagline}</p>
        </div>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
      </div>

      <p className="mt-5 text-sm leading-relaxed text-muted">
        {project.summary}
      </p>

      <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
        {project.metrics.map((m) => (
          <div key={m.label}>
            <dd className="font-mono text-lg text-headline">{m.value}</dd>
            <dt className="text-xs text-muted">{m.label}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
        {project.stack.slice(0, 4).map((s) => (
          <span key={s} className="font-mono text-xs text-muted">
            {s}
          </span>
        ))}
      </div>
    </Link>
  );
}
