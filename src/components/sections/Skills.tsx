import Reveal from "@/components/ui/Reveal";
import { SKILL_GROUPS } from "@/content/skills";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          02 — Toolkit
        </p>
        <h2 className="mt-4 font-display text-4xl text-headline md:text-5xl">
          Backend depth, full-stack reach
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          I pick boring, provable tools and go deep. Every stack below has
          shipped to production under real traffic.
        </p>
      </Reveal>

      <ul className="mt-14 grid gap-5 sm:grid-cols-2">
        {SKILL_GROUPS.map((group, i) => (
          <Reveal as="li" key={group.title} delay={i * 0.08}>
            <div className="h-full rounded-3xl border border-white/[0.07] bg-white/[0.02] p-7 transition-colors hover:border-accent/30">
              <h3 className="font-display text-2xl text-headline">
                {group.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{group.caption}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/[0.08] px-3 py-1.5 font-mono text-xs text-headline/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
