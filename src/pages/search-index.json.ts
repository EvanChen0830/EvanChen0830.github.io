import type { APIRoute } from 'astro';
import { PROJECTS } from '../data/projects';
import { RESEARCH_HIGHLIGHTS } from '../data/highlights';
import { getAllArticles } from '../lib/content';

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

  const docs = [
    ...articles.map((a) => ({
      title: a.title,
      description: a.description,
      href: a.href,
      kind: a.category,
      tags: a.tags,
      content: stripMarkdown(a.entry.body),
    })),
    ...RESEARCH_HIGHLIGHTS.map((h) => ({
      title: h.title,
      description: h.tldr,
      href: h.href,
      kind: `Highlight · ${h.venue}`,
      tags: h.categories.map((c) => c.label),
      content: `${h.tldr} ${h.abstract ?? ''}`,
    })),
    ...PROJECTS.map((p) => ({
      title: p.title,
      description: `${p.subtitle} — ${p.summary}`,
      href: p.links[0]?.href ?? '/projects/',
      kind: `Project · ${p.category}`,
      tags: p.tags,
      content: (p.metrics ?? []).join(' '),
    })),
    {
      title: 'About — Tsung-Yu (Evan) Chen',
      description: 'Biography, experience, education, honors, and contact links.',
      href: '/about/',
      kind: 'Page',
      tags: ['about', 'biography', 'experience'],
      content: 'Tsung-Yu Evan Chen Vatic Labs VICI National Tsing Hua University WorldQuant Global Alphathon',
    },
  ];

  return new Response(JSON.stringify(docs), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
