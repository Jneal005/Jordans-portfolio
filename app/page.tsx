import ThemeToggle from "@/components/ThemeToggle";

// Temporary "it works" page for piece 1. Piece 3 replaces it with the real home page.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16">
      <div className="flex items-center justify-between">
        <p className="font-mono text-sm text-muted">jordans-portfolio · setup check</p>
        <ThemeToggle />
      </div>

      <h1 className="font-display text-5xl font-bold tracking-tight">
        Jordan&apos;s Portfolio<span className="idle-breathe text-accent">.</span>
      </h1>

      <p className="text-lg text-muted">
        If you can read this in three different fonts and the button flips the colors, piece 1 works.
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="idle-float rounded-xl border border-border bg-surface p-4">
          <p className="font-display text-xl font-semibold">Space Grotesk</p>
          <p className="text-sm text-muted">Headings</p>
        </div>
        <div className="idle-float idle-delay-1 rounded-xl border border-border bg-surface p-4">
          <p className="text-xl">Inter</p>
          <p className="text-sm text-muted">Body text</p>
        </div>
        <div className="idle-float idle-delay-2 rounded-xl border border-border bg-surface p-4">
          <p className="font-mono text-xl text-accent">JetBrains</p>
          <p className="text-sm text-muted">Tags and badges</p>
        </div>
      </div>
    </main>
  );
}
