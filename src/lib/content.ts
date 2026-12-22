import { getCollection, type CollectionEntry } from 'astro:content';
import { PIPELINE_STAGES, STAGE_MAP, type StageSlug } from '../data/pipeline';

export type QuantEntry = CollectionEntry<'quant'>;
export type MlEntry = CollectionEntry<'ml'>;

export interface NormalizedArticle {
  id: string;
  collection: 'quant' | 'ml';
  slug: string;
  stage?: StageSlug;
  stageLabel: string;
  accent: 'ticker' | 'guide' | 'feat' | 'time' | 'label';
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
  entry: QuantEntry | MlEntry;
}

export function estimateReadingTime(body: string | undefined): { minutes: number; words: number } {
  if (!body) return { minutes: 5, words: 1000 };
  const cleaned = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' equation ')
    .replace(/\$[^$\n]+\$/g, ' math ')
    .replace(/<[^>]+>/g, ' ');
  const words = cleaned.trim().split(/\s+/).filter(Boolean).length;
  // Technical / mathematical prose reads slower (~190 wpm)
  const minutes = Math.max(2, Math.round(words / 190));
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

export function getQuantSlug(id: string): { stage: StageSlug; slug: string } {
  const clean = id.replace(/\.(md|mdx)$/, '');
  const [stage, ...rest] = clean.split('/');
  return {
    stage: stage as StageSlug,
    slug: rest.join('/'),
  };
}

export async function getAllQuantArticles(): Promise<NormalizedArticle[]> {
  const entries = await getCollection('quant', ({ data }) => !data.draft);
  return entries
    .map((entry) => {
      const { stage, slug } = getQuantSlug(entry.id);
      const stageMeta = STAGE_MAP[entry.data.stage ?? stage];
      const { minutes, words } = estimateReadingTime(entry.body);
      return {
        id: entry.id,
        collection: 'quant' as const,
        slug,
        stage: stageMeta.slug,
        stageLabel: stageMeta.label,
        accent: stageMeta.color,
        href: `/quant/${stageMeta.slug}/${slug}/`,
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
    .sort((a, b) => {
      const dateDiff = b.date.getTime() - a.date.getTime();
      if (dateDiff !== 0) return dateDiff;
      const stageA = PIPELINE_STAGES.findIndex((s) => s.slug === a.stage);
      const stageB = PIPELINE_STAGES.findIndex((s) => s.slug === b.stage);
      return stageA - stageB;
    });
}

export async function getAllMlArticles(): Promise<NormalizedArticle[]> {
  const entries = await getCollection('ml', ({ data }) => !data.draft);
  return entries
    .map((entry) => {
      const slug = entry.id.replace(/\.(md|mdx)$/, '');
      const { minutes, words } = estimateReadingTime(entry.body);
      return {
        id: entry.id,
        collection: 'ml' as const,
        slug,
        stageLabel: 'Machine Learning',
        accent: 'time' as const,
        href: `/machine-learning/${slug}/`,
        title: entry.data.title,
        description: entry.data.description,
        date: entry.data.date,
        updated: entry.data.updated,
        tags: entry.data.tags,
        featured: entry.data.featured,
        readingTime: minutes,
        wordCount: words,
        entry,
      };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

export async function getAllArticles(): Promise<NormalizedArticle[]> {
  const [quant, ml] = await Promise.all([getAllQuantArticles(), getAllMlArticles()]);
  return [...quant, ...ml].sort((a, b) => b.date.getTime() - a.date.getTime());
}
