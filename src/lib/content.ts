import { getCollection, type CollectionEntry } from 'astro:content';

export type NoteEntry = CollectionEntry<'notes'>;
export type AccentToken = 'feat' | 'label' | 'ticker' | 'time' | 'guide';

export interface NormalizedArticle {
  id: string;
  slug: string;
  category: string;
  accent: AccentToken;
  href: string;
  title: string;
  description: string;
  date: Date;
  updated?: Date;
  tags: string[];
  featured: boolean;
  readingTime: number;
  wordCount: number;
  pdf?: string;
  entry: NoteEntry;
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

export async function getAllArticles(): Promise<NormalizedArticle[]> {
  let entries: NoteEntry[] = [];
  try {
    entries = await getCollection('notes', ({ data }) => !data.draft);
  } catch {
    return [];
  }

  return entries
    .map((entry) => {
      const slug = entry.id.replace(/\.(md|mdx)$/, '');
      const { minutes, words } = estimateReadingTime(entry.body);
      return {
        id: entry.id,
        slug,
        category: entry.data.category,
        accent: entry.data.accent,
        href: `/notes/${slug}/`,
        title: entry.data.title,
        description: entry.data.description,
        date: entry.data.date,
        updated: entry.data.updated,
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
