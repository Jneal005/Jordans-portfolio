import ProjectCard from "@/components/ProjectCard";
import { getAllProjects } from "@/lib/projects";

// Home page: a short intro, then a card for every project in data/projects.json.
export default function Home() {
  const projects = getAllProjects();

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-6 py-16">
      <section className="flex flex-col gap-5">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Software developer · Charlotte, NC
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          Hi, I&apos;m Jordan. I build web, mobile and game projects
          <span className="idle-breathe text-accent">.</span>
        </h1>
        <p className="max-w-2xl text-lg text-muted">
          I&apos;m in Per Scholas&apos;s Software Engineering track. Here&apos;s what I&apos;m building right now.
        </p>
      </section>

      <section id="projects" className="flex flex-col gap-6 scroll-mt-8">
        <h2 className="font-display text-3xl font-bold tracking-tight">Projects</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}
