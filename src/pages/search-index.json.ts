import type { APIRoute } from 'astro';
import yaml from 'js-yaml';
import researchTreeRaw from '../data/research_tree.yaml?raw';
import { PROJECTS } from '../data/projects';
import { getAllArticles } from '../lib/content';
import type { ResearchTreeData } from '../components/ResearchTree.astro';

function stripMarkdown(md: string | undefined): string {
  if (!md) return '';
  return md
    .replace(/^import\s+.*$/gm, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*_`[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 4000);
}

export const GET: APIRoute = async () => {
  const articles = await getAllArticles();
  const tree = yaml.load(researchTreeRaw) as ResearchTreeData;

  const docs = [
    ...articles.map((a) => ({
      title: a.title,
      description: a.description,
      href: a.href,
      kind: a.stageLabel,
      tags: a.tags,
      content: stripMarkdown(a.entry.body),
    })),
    ...PROJECTS.map((p) => ({
      title: p.title,
      description: `${p.subtitle} — ${p.summary}`,
      href: p.links[0]?.href ?? '/projects/',
      kind: `Project · ${p.category}`,
      tags: p.tags,
      content: p.metrics.join(' '),
    })),
    ...tree.branches.flatMap((b) =>
      b.topics.map((t) => ({
        title: t.id ? `${t.id}: ${t.title}` : t.title,
        description: t.q ?? `${b.label} research topic`,
        href: t.url ?? '/research/#research-map',
        kind: `Research Map · ${b.label}`,
        tags: [b.slug, t.p ?? 'topic'],
        content: `${b.label} ${t.title} ${t.q ?? ''}`,
      }))
    ),
  ];

  return new Response(JSON.stringify(docs), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
