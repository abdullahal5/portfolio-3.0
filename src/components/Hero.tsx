import Image from "next/image";

const STACK = ["NestJS", "Next.js", "PostgreSQL", "Flutter"] as const;

export default function Hero() {
  return (
    <header
      id="home"
      className="relative flex min-h-screen flex-col items-center px-6 pt-[150px] text-center"
    >
      {/* Grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(199, 234, 154, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(199, 234, 154, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* signature background glyph — nods to the developer identity */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[48%] -z-10 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-mono text-[clamp(220px,32vw,460px)] font-medium tracking-[-10px] text-accent/[0.035]"
      >
        {"{ }"}
      </span>

      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(600px 400px at 50% 8%, rgb(199 234 154 / 0.07), transparent 70%), radial-gradient(800px 500px at 85% 60%, rgb(120 140 200 / 0.05), transparent 70%)",
        }}
      />

      {/* stack tags */}
      <div className="mb-7 flex flex-wrap justify-center gap-2">
        {STACK.map((tag) => (
          <span
            key={tag}
            className="whitespace-nowrap rounded-full border border-border bg-tag-bg px-3.5 py-1.5 font-mono text-xs tracking-wide text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* headline */}
      <h1 className="max-w-3xl font-display text-[clamp(2.6rem,6.5vw,4.6rem)] font-normal leading-[1.08] tracking-tight">
        Clean backend,
        <br />
        <span className="italic text-headline">scalable</span>{" "}
        <span className="text-muted-2">systems.</span>
      </h1>

      <p className="mt-6 max-w-[480px] text-[1.05rem] leading-relaxed text-muted">
        <strong className="font-medium text-headline">Dhaka-based</strong>{" "}
        backend &amp; full-stack developer — building production-ready APIs,
        dashboards, and mobile apps that hold up under real users.
      </p>

      {/* CTAs */}
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <a
          href="#work"
          className="rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-accent-text transition-all hover:-translate-y-px hover:shadow-[0_0_32px_rgba(199,234,154,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          See my work
        </a>
        <a
          href="#contact"
          className="rounded-full border border-border px-7 py-3.5 text-sm font-medium text-headline transition-all hover:-translate-y-px hover:bg-white/[0.05] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          Get in touch
        </a>
      </div>

      {/* portrait — faded into background on all sides via a single radial mask */}
      <div
        className="relative mt-16 aspect-[3/4] w-[min(420px,78vw)]"
        style={{
          maskImage:
            "radial-gradient(ellipse 78% 85% at 50% 32%, black 45%, transparent 94%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 78% 85% at 50% 32%, black 45%, transparent 94%)",
        }}
      >
        <Image
          src="/portfolio.png"
          alt="Your Name"
          fill
          className="object-cover object-top"
          priority
        />
      </div>
    </header>
  );
}
