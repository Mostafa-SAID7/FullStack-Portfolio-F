import type { ProjectCategory, ProjectNiche } from '@/types/project';

interface ProjectLite {
  id: number;
  slug: string;
  categories: ProjectCategory[];
  niche: ProjectNiche;
  subNiche: string;
  techStack: {
    frontend: string[];
    backend: string[];
    devops: string[];
  };
  year: string;
  context: string;
}

/**
 * Calculates a similarity score between two projects to determine "Related Projects".
 * Scoring rules:
 * - Shared Category: +3 pts per match
 * - Same Niche: +5 pts
 * - Same Business Context (Company): +4 pts
 * - Shared Tech Tools: +1 pt per shared tech string
 * - Recency: Ties prefer newer projects
 */
export function getRelatedProjects<T extends ProjectLite>(
  current: T,
  all: T[],
  limit: number = 2
): T[] {
  const scored = all
    .filter(p => p.id !== current.id)
    .map(project => {
      let score = 0;

      // 1. Shared Categories
      const sharedCats = project.categories.filter(c => current.categories.includes(c));
      score += sharedCats.length * 5;

      // 2. Same Niche (Case-insensitive)
      if (project.niche.toLowerCase().trim() === current.niche.toLowerCase().trim()) {
        score += 20;
      }

      // 3. Same Sub-niche (CRITICAL MATCH - Case-insensitive)
      if (
        project.subNiche.toLowerCase().trim() === current.subNiche.toLowerCase().trim() &&
        project.subNiche.trim() !== ""
      ) {
        score += 35;
      }

      // 4. Same Context (Employer/Agency)
      if (project.context === current.context) score += 5;

      // 5. Tech Stack Similarity (Capped at 12 to avoid boilerplate dominance)
      const currentTech = new Set([
        ...current.techStack.frontend,
        ...current.techStack.backend,
        ...(current.techStack.devops || [])
      ]);
      const projectTech = [
        ...project.techStack.frontend,
        ...project.techStack.backend,
        ...(project.techStack.devops || [])
      ];
      const sharedTech = projectTech.filter(t => currentTech.has(t));
      const techScore = Math.min(sharedTech.length * 1.5, 12);
      score += techScore;

      // 6. Add a small random jitter to prevent static results for identical scores
      score += Math.random() * 0.1;

      return { project, score };
    });

  // Sort by score descending, then by year descending
  return scored
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.project.year.localeCompare(a.project.year);
    })
    .slice(0, limit)
    .map(s => s.project);
}
