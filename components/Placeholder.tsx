// A dashed, orange box that marks content I still need to fill in.
// It's meant to be impossible to miss before the site is shared.
export default function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg border border-dashed border-accent px-3 py-2 font-mono text-sm text-accent ${className}`}
    >
      [NEEDS {label}]
    </span>
  );
}
