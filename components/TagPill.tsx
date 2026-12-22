// A small label like "Mobile" or "React Native".
export default function TagPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-bg px-2.5 py-0.5 font-mono text-xs text-text">
      {children}
    </span>
  );
}
