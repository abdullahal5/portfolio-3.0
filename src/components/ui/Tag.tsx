export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="whitespace-nowrap rounded-pill border border-border bg-tag-bg px-3.5 py-1.5 font-mono text-xs tracking-wide text-muted">
      {children}
    </span>
  );
}
