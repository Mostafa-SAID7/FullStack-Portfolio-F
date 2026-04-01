// ─── Project data aggregator ──────────────────────────────────────────────────
// Each project lives in its own file under src/data/projects/{id}-{slug}.ts
// Add new projects there and import them here.

import eInventory    from './projects/14-e-inventory';
import clothingShop  from './projects/13-clothing-shop';
import bella         from './projects/15-bella';
import underArmour   from './projects/16-under-armour';
import shofTv        from './projects/17-shof-tv';
import drMedicare    from './projects/18-dr-medicare';
import littleBoys    from './projects/19-little-boys';
import wayfera       from './projects/20-wayfera';
import velocity      from './projects/21-velocity';
import vingoRoll     from './projects/22-vingo-roll';
import communityCar  from './projects/23-community-car';
import naseemSchoolHub from './projects/24-naseem-school-hub';
import fernDashboardHub from './projects/25-fern-dashboard-hub';
import pharmacaConnect from './projects/27-pharmaca-connect';
import erpCompany from './projects/28-erp-company';
import voxtics from './projects/29-voxtics';
import bunzo from './projects/30-bunzo';
import tuximo from './projects/31-tuximo';
import finovia from './projects/32-finovia';
import naarNoor from './projects/33-naar-noor';
import restaurantApi from './projects/34-restaurant-api';

// ─── Shared types ─────────────────────────────────────────────────────────────
import type { LocalizedString, ProjectSummary, Project, TechStack } from '@/types/project';
export type { LocalizedString };

// ─── Aggregated arrays (Summaries only for performance) ────────────────────────
export const PROJECTS: ProjectSummary[] = [
  eInventory,
  clothingShop,
  bella,
  underArmour,
  shofTv,
  drMedicare,
  littleBoys,
  wayfera,
  velocity,
  vingoRoll,
  communityCar,
  naseemSchoolHub,
  fernDashboardHub,
  pharmacaConnect,
  erpCompany,
  voxtics,
  bunzo,
  tuximo,
  finovia,
  naarNoor,
  restaurantApi,
];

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
