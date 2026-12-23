import { agenticProjects, apps, comingSoonProjects, courseworkProjects, dataProjects, funStuff, videoGames, type Project } from "./content";

export const projectCategories = [
  { title: "Agentic Pipelines", description: "AI agents, automation and evidence-driven systems.", href: "/agentic-pipelines", projects: agenticProjects, accent: "var(--accent-productivity)" },
  { title: "Passion Projects", description: "Experiments inspired by interests and practical questions.", href: "/passion-projects", projects: funStuff, accent: "var(--accent-fun)" },
  { title: "Video Games", description: "Interactive worlds, mechanics and intelligent systems.", href: "/video-games", projects: videoGames, accent: "var(--accent-games)" },
  { title: "Data Science", description: "Machine learning, data analysis and model evaluation.", href: "/data-science", projects: dataProjects, accent: "var(--accent-data)" },
  { title: "Apps", description: "Practical tools designed around real problems.", href: "/helpful-apps", projects: apps, accent: "var(--accent-apps)" },
  { title: "Coursework", description: "Academic work, exercises and hands-on learning.", href: "/coursework", projects: courseworkProjects, accent: "var(--accent-coursework)" },
  { title: "Coming Soon", description: "Ideas, research directions and projects in development.", href: "/coming-soon", projects: comingSoonProjects, accent: "var(--accent-comingsoon)" },
];

export function projectSlug(project: Project) {
  return project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
export function projectHref(project: Project) {
  return "/projects/" + projectSlug(project);
}
export function projectTeaser(project: Project) {
  return project.summary ?? project.description;
}
export function shortProjectDescription(project: Project) {
  if (project.title === "FSO Risk Explorer") return "Financial statement risk explorer";
  const words = projectTeaser(project).trim().split(/\s+/);
  return words.slice(0, 7).join(" ") + (words.length > 7 ? "…" : "");
}
