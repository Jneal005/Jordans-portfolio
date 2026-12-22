import Link from "next/link";
import type { Project } from "@/lib/projects";
import StatusBadge from "./StatusBadge";
import TagPill from "./TagPill";

// One project on the home page. The whole card is a link to its detail page.
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent"
    >
      <h3 className="font-display text-xl font-bold tracking-tight group-hover:text-accent">
        {project.name}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-muted">{project.pitch}</p>
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={project.status} />
        {project.tags.map((tag) => (
          <TagPill key={tag}>{tag}</TagPill>
        ))}
      </div>
    </Link>
  );
}
