import Link from "next/link";

type Props = {
  href: string;
  variant?: "accent" | "ghost";
  children: React.ReactNode;
};

const styles = {
  accent: "bg-accent text-accent-text hover:-translate-y-px hover:shadow-glow",
  ghost:
    "border border-border text-headline hover:-translate-y-px hover:bg-white/[0.05]",
} as const;

export default function ButtonLink({
  href,
  variant = "accent",
  children,
}: Props) {
  return (
    <Link
      href={href}
      className={`rounded-pill px-7 py-3.5 text-sm font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}
