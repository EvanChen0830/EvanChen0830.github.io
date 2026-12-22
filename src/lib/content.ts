import { getCollection, type CollectionEntry } from 'astro:content';
import { TRACK_MAP, type AccentToken, type BlogTrackSlug, type ResearchTrackSlug } from '../data/tracks';

export type ProjectEntry = CollectionEntry<'projects'>;
export type BlogEntry = CollectionEntry<'blog'>;

export interface NormalizedProject {
  id: string;
  slug: string;
  href: string;
  title: string;
  subtitle?: string;
  description: string;
  abstract?: string;
  date: Date;
  year: string;
  status: string;
  venue: string;
  authors: string;
  track: ResearchTrackSlug;
  trackLabel: string;
  trackShortLabel: string;
  topics: string[];
  accent: AccentToken;
  highlight: boolean;
  order?: number;
  diagram?: string;
  image?: string;
  mediaAlt: string;
  keyResults: string[];
  links: { label: string; href: string; external?: boolean }[];
  readingTime: number;
  wordCount: number;
  entry: ProjectEntry;
}

export interface NormalizedBlogPost {
  id: string;
  slug: string;
  href: string;
  title: string;
  description: string;
  date: Date;
  updated?: Date;
  track: BlogTrackSlug;
  trackLabel: string;
  trackShortLabel: string;
  series?: string;
  accent: AccentToken;
  tags: string[];
  featured: boolean;
  readingTime: number;
  wordCount: number;
  pdf?: string;
  entry: BlogEntry;
}

export function estimateReadingTime(body: string | undefined): { minutes: number; words: number } {
  if (!body) return { minutes: 3, words: 600 };
  const cleaned = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' equation ')
    .replace(/\$[^$\n]+\$/g, ' math ')
    .replace(/<[^>]+>/g, ' ');
  const words = cleaned.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return { minutes, words };
}

export function formatDate(date: Date, style: 'short' | 'long' = 'short'): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export async function getAllProjects(): Promise<NormalizedProject[]> {
  let entries: ProjectEntry[] = [];
  try {
    entries = await getCollection('projects', ({ data }) => !data.draft);
  } catch {
    return [];
  }

  return entries
    .map((entry) => {
      const slug = entry.id.replace(/\.(md|mdx)$/, '');
      const trackInfo = TRACK_MAP[entry.data.track];
      const { minutes, words } = estimateReadingTime(entry.body);
      return {
        id: entry.id,
        slug,
        href: `/projects/${slug}/`,
        title: entry.data.title,
        subtitle: entry.data.subtitle,
        description: entry.data.description,
        abstract: entry.data.abstract,
        date: entry.data.date,
        year: entry.data.year ?? String(entry.data.date.getUTCFullYear()),
        status: entry.data.status,
        venue: entry.data.venue,
        authors: entry.data.authors,
        track: entry.data.track,
        trackLabel: trackInfo.label,
        trackShortLabel: trackInfo.shortLabel,
        topics: entry.data.topics,
        accent: entry.data.accent ?? trackInfo.accent,
        highlight: entry.data.highlight,
        order: entry.data.order,
        diagram: entry.data.diagram,
        image: entry.data.image,
        mediaAlt: entry.data.mediaAlt ?? entry.data.title,
        keyResults: entry.data.keyResults,
        links: entry.data.links,
        readingTime: minutes,
        wordCount: words,
        entry,
      };
    })
    .sort((a, b) => {
      if (a.order !== undefined && b.order !== undefined) return a.order - b.order;
      if (a.order !== undefined) return -1;
      if (b.order !== undefined) return 1;
      return b.date.getTime() - a.date.getTime();
    });
}

export async function getHighlightedProjects(): Promise<NormalizedProject[]> {
  const all = await getAllProjects();
  return all.filter((p) => p.highlight);
}

export async function getAllBlogPosts(): Promise<NormalizedBlogPost[]> {
  let entries: BlogEntry[] = [];
  try {
    entries = await getCollection('blog', ({ data }) => !data.draft);
  } catch {
    return [];
  }

  return entries
    .map((entry) => {
      const slug = entry.id.replace(/\.(md|mdx)$/, '');
      const trackInfo = TRACK_MAP[entry.data.track];
      const { minutes, words } = estimateReadingTime(entry.body);
      return {
        id: entry.id,
        slug,
        href: `/blog/${slug}/`,
        title: entry.data.title,
        description: entry.data.description,
        date: entry.data.date,
        updated: entry.data.updated,
        track: entry.data.track,
        trackLabel: trackInfo.label,
        trackShortLabel: trackInfo.shortLabel,
        series: entry.data.series,
        accent: entry.data.accent ?? trackInfo.accent,
        tags: entry.data.tags,
        featured: entry.data.featured,
        readingTime: minutes,
        wordCount: words,
        pdf: entry.data.pdf,
        entry,
      };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}
