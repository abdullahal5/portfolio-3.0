import { Mail } from "lucide-react";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import ButtonLink from "./ui/ButtonLink";
import { site } from "@/lib/site";

export default function Contact() {
  return (
    <Section id="contact">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface px-8 py-16 text-center sm:px-16">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 w-2/3 rounded-pill bg-accent/10 blur-3xl"
          />
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-accent">
            04 — Contact
          </p>
          <h2 className="mx-auto max-w-xl font-display text-[clamp(2rem,4.5vw,3rem)] leading-[1.12] tracking-tight text-headline">
            Got an API that needs{" "}
            <span className="italic text-muted-2">to hold up?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md leading-relaxed text-muted">
            Available for contract work — usually replying within a few hours,{" "}
            {site.location} time.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href={`mailto:${site.email}`}>Email me</ButtonLink>
            <ButtonLink href={site.calendly} variant="ghost">
              Book a call
            </ButtonLink>
          </div>
          <div className="mt-10 flex justify-center gap-3">
            {[
              { Icon: Mail, href: `mailto:${site.email}`, label: "Email" },
              { Icon: Mail, href: site.socials.github, label: "GitHub" },
              {
                Icon: Mail,
                href: site.socials.linkedin,
                label: "LinkedIn",
              },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="rounded-pill border border-border p-3 text-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
