export type ProjectCategory = 'all' | 'ai-systems' | 'full-stack' | 'operations';

export interface FilterableProject {
  slug: string;
  categories: Exclude<ProjectCategory, 'all'>[];
}

export function filterProjects<T extends FilterableProject>(
  projects: readonly T[],
  category: ProjectCategory,
): T[] {
  if (category === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.categories.includes(category));
}

export function getAdjacentProjects<T extends { slug: string }>(
  projects: readonly T[],
  activeSlug: string,
): { prev: T | null; next: T | null; currentIndex: number } {
  const index = projects.findIndex((p) => p.slug === activeSlug);
  if (index === -1 || projects.length === 0) {
    return { prev: null, next: null, currentIndex: -1 };
  }
  const prevIndex = (index - 1 + projects.length) % projects.length;
  const nextIndex = (index + 1) % projects.length;
  return {
    prev: projects.length > 1 ? projects[prevIndex] : null,
    next: projects.length > 1 ? projects[nextIndex] : null,
    currentIndex: index,
  };
}

export function isSafeExternalUrl(url: string | undefined | null): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function parseCaseStudySlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/work\/([a-z0-9-]+)\/?$/i);
  return match ? match[1].toLowerCase() : null;
}
