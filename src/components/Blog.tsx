import Link from "next/link";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { posts } from "@/content/posts";

export default function Blog() {
  return (
    <Section id="blog">
      <SectionHeading
        index="03"
        label="Writing"
        title="Notes from the"
        accent="terminal."
      />
      <ul className="divide-y divide-border border-y border-border">
        {posts.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.06}>
            <li>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-col gap-2 py-7 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <div>
                  <h3 className="font-display text-xl text-headline transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>
                <p className="shrink-0 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted-2">
                  {post.tag} · {post.readingTime}
                </p>
              </Link>
            </li>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
