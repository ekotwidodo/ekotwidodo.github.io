import { getCollection, type CollectionEntry } from 'astro:content';

/**
 * Service layer for querying and filtering content collections.
 * Encapsulates data fetching and sorting logic to preserve Clean Architecture.
 */

export type ArticleEntry = CollectionEntry<'articles'>;
export type ResearchEntry = CollectionEntry<'research'>;
export type ProjectEntry = CollectionEntry<'projects'>;
export type TalkEntry = CollectionEntry<'talks'>;

/** Canonical slug derived from a content collection entry id (strips extension). */
export function entrySlug(id: string): string {
  return id.replace(/\.(md|mdx)$/, '');
}

function isTemplate(id: string): boolean {
  const normalized = id.toLowerCase().replace(/\\/g, '/');
  return (
    normalized === 'template' ||
    normalized === 'template.md' ||
    normalized === 'template.mdx' ||
    normalized.endsWith('/template') ||
    normalized.endsWith('/template.md') ||
    normalized.endsWith('/template.mdx')
  );
}

/**
 * Fetch all published articles sorted by datetime descending (newest first)
 */
export async function getAllArticles(): Promise<ArticleEntry[]> {
  const articles = await getCollection('articles', ({ id, data }) => {
    if (isTemplate(id)) return false;
    return !data.draft;
  });

  return articles.sort((a, b) => {
    const timeA = new Date(a.data.date).getTime();
    const timeB = new Date(b.data.date).getTime();
    if (timeB !== timeA) {
      return timeB - timeA;
    }
    // Fallback tie-breaker if timestamps are identical:
    // Sort reverse-alphabetically by id/filename so latest files appear first
    return b.id.localeCompare(a.id);
  });
}

/**
 * Fetch all articles belonging to a specific series, sorted by part number ascending
 */
async function getArticlesBySeries(seriesName: string): Promise<ArticleEntry[]> {
  const articles = await getAllArticles();
  const normalizedTarget = seriesName.trim().toLowerCase();

  const seriesArticles = articles.filter(
    (a) => a.data.series && a.data.series.name.trim().toLowerCase() === normalizedTarget
  );

  return seriesArticles.sort((a, b) => {
    const partA = a.data.series?.part ?? 0;
    const partB = b.data.series?.part ?? 0;
    return partA - partB;
  });
}

/**
 * Interface representing series navigation context for an article
 */
export interface SeriesNavigationInfo {
  seriesName: string;
  currentPart: number;
  totalParts: number;
  allParts: ArticleEntry[];
  prevArticle?: ArticleEntry;
  nextArticle?: ArticleEntry;
}

/**
 * Get series navigation details for a given article
 */
export async function getSeriesNavigation(
  currentArticle: ArticleEntry
): Promise<SeriesNavigationInfo | undefined> {
  if (!currentArticle.data.series) return undefined;

  const seriesName = currentArticle.data.series.name;
  const currentPart = currentArticle.data.series.part;
  const allParts = await getArticlesBySeries(seriesName);

  if (allParts.length === 0) return undefined;

  const currentIndex = allParts.findIndex((item) => item.id === currentArticle.id);
  const prevArticle = currentIndex > 0 ? allParts[currentIndex - 1] : undefined;
  const nextArticle =
    currentIndex >= 0 && currentIndex < allParts.length - 1 ? allParts[currentIndex + 1] : undefined;

  return {
    seriesName,
    currentPart,
    totalParts: allParts.length,
    allParts,
    prevArticle,
    nextArticle
  };
}

/**
 * Fetch all research entries sorted by year and datetime descending
 */
async function getAllResearch(): Promise<ResearchEntry[]> {
  const research = await getCollection('research', ({ id, data }) => {
    if (isTemplate(id)) return false;
    return !data.draft;
  });
  return research.sort((a, b) => {
    if (b.data.year !== a.data.year) {
      return b.data.year - a.data.year;
    }
    const diff = new Date(b.data.date).getTime() - new Date(a.data.date).getTime();
    if (diff !== 0) return diff;
    return b.id.localeCompare(a.id);
  });
}

/**
 * Fetch all projects sorted by datetime descending
 */
export async function getAllProjects(): Promise<ProjectEntry[]> {
  const projects = await getCollection('projects', ({ id, data }) => {
    if (isTemplate(id)) return false;
    return !data.draft;
  });
  return projects.sort((a, b) => {
    const diff = new Date(b.data.date).getTime() - new Date(a.data.date).getTime();
    if (diff !== 0) return diff;
    return b.id.localeCompare(a.id);
  });
}

/**
 * Fetch all talks sorted by datetime descending
 */
export async function getAllTalks(): Promise<TalkEntry[]> {
  const talks = await getCollection('talks', ({ id, data }) => {
    if (isTemplate(id)) return false;
    return !data.draft;
  });
  return talks.sort((a, b) => {
    const diff = new Date(b.data.date).getTime() - new Date(a.data.date).getTime();
    if (diff !== 0) return diff;
    return b.id.localeCompare(a.id);
  });
}

/**
 * Normalized "Projects & Research" index entry.
 * Merges the `projects` and `research` collections into a single stream that
 * powers the home section and the archive `projects` tab.
 */
export interface WorkIndexEntry {
  kind: 'project' | 'research';
  id: string;
  title: string;
  summary: string;
  date: Date;
  year: number;
  tags: string[];
  role?: string;
  status?: string;
  venue?: string;
  url?: string;
  repoUrl?: string;
}

export async function getWorkIndex(): Promise<WorkIndexEntry[]> {
  const [projects, research] = await Promise.all([getAllProjects(), getAllResearch()]);

  const entries: WorkIndexEntry[] = [
    ...projects.map((project) => ({
      kind: 'project' as const,
      id: project.id,
      title: project.data.title,
      summary: project.data.description,
      date: new Date(project.data.date),
      year: new Date(project.data.date).getFullYear(),
      tags: project.data.technologies ?? [],
      role: project.data.role || undefined,
      status: project.data.status,
      url: project.data.demoUrl || undefined,
      repoUrl: project.data.repoUrl || undefined
    })),
    ...research.map((item) => ({
      kind: 'research' as const,
      id: item.id,
      title: item.data.title,
      summary: item.data.abstract,
      date: new Date(item.data.date),
      year: item.data.year,
      tags: item.data.keywords ?? [],
      venue: item.data.venue || undefined,
      status: item.data.status,
      url: item.data.url || (item.data.doi ? `https://doi.org/${item.data.doi}` : undefined)
    }))
  ];

  return entries.sort((a, b) => b.date.getTime() - a.date.getTime());
}

/**
 * Distinct years across every archiveable collection, newest first.
 * Used to populate the archive year filter.
 */
export async function getAllArchiveYears(): Promise<number[]> {
  const [articles, work, talks] = await Promise.all([
    getAllArticles(),
    getWorkIndex(),
    getAllTalks()
  ]);

  const years = new Set<number>();
  for (const article of articles) years.add(new Date(article.data.date).getFullYear());
  for (const item of work) years.add(item.year);
  for (const talk of talks) years.add(new Date(talk.data.date).getFullYear());

  return Array.from(years).sort((a, b) => b - a);
}
