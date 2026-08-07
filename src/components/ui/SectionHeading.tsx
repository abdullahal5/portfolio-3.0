export default function SectionHeading({
  index,
  label,
  title,
  accent,
}: {
  index: string;
  label: string;
  title: string;
  accent?: string;
}) {
  return (
    <div className="mb-14 max-w-2xl">
      <p className="mb-4 font-mono text-xs tracking-[0.18em] text-accent uppercase">
        {index} — {label}
      </p>
      <h2 className="font-display text-[clamp(2rem,4.5vw,3.1rem)] font-normal leading-[1.12] tracking-tight text-headline">
        {title}{" "}
        {accent && <span className="italic text-muted-2">{accent}</span>}
      </h2>
    </div>
  );
}
