"use client";

// The light/dark button. It flips the data-theme attribute on <html>
// and saves your choice so it sticks on your next visit.
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing can block storage; the toggle still works for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-sm text-text transition-colors hover:border-accent hover:text-accent"
    >
      {/* Both labels exist; CSS shows the right one, so there's no mismatch on load. */}
      <span className="dark:hidden">☾ Dark</span>
      <span className="hidden dark:inline">☀ Light</span>
    </button>
  );
}
