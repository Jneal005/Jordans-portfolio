import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

// The bar at the top of every page.
export default function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        <Link href="/" className="font-display text-lg font-bold tracking-tight">
          Jordan&apos;s Portfolio
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/#projects" className="hover:text-accent">Projects</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
