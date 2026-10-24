import type { Project } from "@/types";
import { projects } from "@/data/portfolio";
import { mock } from "./_client";

// TODO backend: GET /projects
export async function getProjects(): Promise<Project[]> {
  return mock(projects);
}

export async function getFeaturedProjects(limit = 6): Promise<Project[]> {
  return mock(projects.slice(0, limit));
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return mock(projects.find((p) => p.slug === slug) ?? null);
}

/** Next project in the list (wraps around) — used for "next project" navigation. */
export async function getNextProject(slug: string): Promise<Project> {
  const i = projects.findIndex((p) => p.slug === slug);
  return mock(projects[(i + 1) % projects.length]);
}
