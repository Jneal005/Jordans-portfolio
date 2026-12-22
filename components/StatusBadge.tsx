import type { Status } from "@/lib/projects";
import Placeholder from "./Placeholder";

// Shows Idea / In progress / MVP / Live. With no status yet, shows a placeholder.
export default function StatusBadge({ status }: { status: Status | null }) {
  if (!status) return <Placeholder label="STATUS" className="px-2 py-0.5 text-xs" />;
  return (
    <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-xs font-medium text-white dark:text-bg">
      {status}
    </span>
  );
}
