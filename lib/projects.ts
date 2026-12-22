import projectsData from "@/data/projects.json";

// The shape of one project in data/projects.json.
// `null` or an empty list means "not filled in yet": the page shows a [NEEDS ...] box.
export type Status = "Idea" | "In progress" | "MVP" | "Live";
export type Tag = "Web" | "Mobile" | "Automation" | "Trading" | "Games";

export type Project = {
  slug: string; // the URL: /projects/<slug>
  name: string;
  pitch: string;
  status: Status | null;
  tags: Tag[];
  featured: boolean;
  order: number; // lower shows first
  problem: string | null;
  features: string[];
  stack: string[];
  screenshots: { src: string; alt: string }[];
  learned: string | null;
  links: { demo: string | null; github: string | null };
};

const projects = projectsData as Project[];

// Every project, sorted by `order`.
export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

// One project by its slug, or undefined if there's no match.
export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
