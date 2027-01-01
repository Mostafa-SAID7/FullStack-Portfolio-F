// ─── Project data aggregator ──────────────────────────────────────────────────
// Each project lives in its own file under src/data/projects/{id}-{slug}.ts
// Add new projects there and import them here.

import { PROJECTS } from './project-summaries';

// ─── Shared types ─────────────────────────────────────────────────────────────
import type { LocalizedString, Project, TechStack } from '@/types/project';
export type { LocalizedString };

// ─── Lightweight summaries are kept separate from on-demand project details ──
export { PROJECTS };

export const ALL_TECH_TAGS = Array.from(
  new Set(PROJECTS.flatMap(p => [
    ...(p.techStack?.frontend || []), 
    ...(p.techStack?.backend || []), 
    ...(p.techStack?.devops || [])
  ]))
).sort();

// ─── Async Detail Loading ─────────────────────────────────────────────────────

/**
 * Dynamic import map for all project detail files.
 */
const projectModuleLoaders = import.meta.glob('./projects/*.ts');

export interface ProjectDetails {
  longDescription: LocalizedString;
  gallery: string[];
  techStack: TechStack;
  urls: { github: string; live: string };
  architecture: string;
  workType: string;
  features: LocalizedString[];
  changelog: any[];
  updates: any[];
  wireframe: any;
}

/**
 * Loads and reconstructs a full Project object for detail pages.
 */
export async function getProject(slug: string): Promise<Project | null> {
  const summary = PROJECTS.find(p => p.slug === slug);
  if (!summary) return null;

  const path = Object.keys(projectModuleLoaders).find(p => p.includes(`-${slug}.ts`));
  if (!path) return null;

  try {
    const module = await projectModuleLoaders[path]() as any;
    
    const data = module.default || module;
    
    // Merge summary with detailed side exports
    return {
      ...summary,
      longDescription: data.longDescription,
      gallery: data.gallery,
      techStack: data.techStack,
      githubUrl: data.githubUrl || data.urls?.github || "",
      liveUrl: data.liveUrl || data.urls?.live || "",
      architecture: data.architecture,
      workType: data.workType,
    } as Project;
  } catch (err) {
    console.error(`Failed to load full project for ${slug}:`, err);
    return null;
  }
}

/**
 * Legacy compatibility or partial detail loading.
 */
export async function getProjectDetails(slug: string): Promise<any | null> {
  const path = Object.keys(projectModuleLoaders).find(p => p.includes(`-${slug}.ts`));
  if (!path) return null;

  try {
    const module = await projectModuleLoaders[path]() as any;
    return {
      features: module.features ?? [],
      changelog: module.changelog ?? [],
      updates: module.updates ?? [],
      wireframe: module.wireframe ?? { tools: [], pages: [] }
    };
  } catch (err) {
    return null;
  }
}
