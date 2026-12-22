import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Placeholder from "@/components/Placeholder";
import StatusBadge from "@/components/StatusBadge";
import TagPill from "@/components/TagPill";
import { getAllProjects, getProject } from "@/lib/projects";

// Build one page per project ahead of time: /projects/n-charge, /projects/galaxt, ...
export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: `${project.name} · Jordan's Portfolio`, description: project.pitch } : {};
}

// A titled block, so every section looks the same.
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-mono text-xs uppercase tracking-widest text-accent">{title}</h2>
      {children}
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-12">
      <Link href="/#projects" className="text-sm text-muted hover:text-accent">
        ← All projects
      </Link>

      {/* 1 + 2: name, pitch, status */}
      <header className="flex flex-col gap-4">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{project.name}</h1>
        <p className="text-lg text-muted">{project.pitch}</p>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={project.status} />
          {project.tags.map((tag) => (
            <TagPill key={tag}>{tag}</TagPill>
          ))}
        </div>
      </header>

      {/* 3 */}
      <Section title="The problem">
        {project.problem ? <p className="leading-relaxed">{project.problem}</p> : <Placeholder label="PROBLEM STATEMENT" className="self-start" />}
      </Section>

      {/* 4 */}
      <Section title="What it does">
        {project.features.length > 0 ? (
          <ul className="list-disc space-y-1 pl-5 leading-relaxed">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        ) : (
          <Placeholder label="3-5 FEATURES" className="self-start" />
        )}
      </Section>

      {/* 5 */}
      <Section title="Tech stack">
        {project.stack.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <TagPill key={s}>{s}</TagPill>
            ))}
          </div>
        ) : (
          <Placeholder label="TECH STACK" className="self-start" />
        )}
      </Section>

      {/* 6 */}
      <Section title="Screenshots">
        {project.screenshots.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {project.screenshots.map((s) => (
              <Image key={s.src} src={s.src} alt={s.alt} width={1200} height={750} className="rounded-xl border border-border" />
            ))}
          </div>
        ) : (
          <Placeholder label="SCREENSHOT" className="aspect-video w-full" />
        )}
      </Section>

      {/* 7 */}
      <Section title="What I learned">
        {project.learned ? <p className="leading-relaxed">{project.learned}</p> : <Placeholder label="WHAT I LEARNED" className="self-start" />}
      </Section>

      {/* 8 */}
      <Section title="Links">
        <div className="flex flex-wrap gap-3">
          {project.links.demo ? (
            <a href={project.links.demo} className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white dark:text-bg">
              Live demo
            </a>
          ) : (
            <Placeholder label="DEMO LINK" />
          )}
          {project.links.github ? (
            <a href={project.links.github} className="rounded-full border border-text px-5 py-2.5 text-sm font-semibold">
              GitHub
            </a>
          ) : (
            <Placeholder label="GITHUB LINK" />
          )}
        </div>
      </Section>
    </main>
  );
}
