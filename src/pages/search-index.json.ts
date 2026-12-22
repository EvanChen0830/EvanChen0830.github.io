import type { APIRoute } from 'astro';
import { getAllBlogPosts, getAllProjects } from '../lib/content';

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
  const [projects, posts] = await Promise.all([getAllProjects(), getAllBlogPosts()]);

  const docs = [
    ...projects.map((p) => ({
      title: p.title,
      description: p.description,
      href: p.href,
      kind: `Project · ${p.trackShortLabel}`,
      tags: [p.track, ...p.topics],
      content: `${p.abstract ?? ''} ${p.keyResults.join(' ')} ${stripMarkdown(p.entry.body)}`,
    })),
    ...posts.map((b) => ({
      title: b.title,
      description: b.description,
      href: b.href,
      kind: `Blog · ${b.trackShortLabel}`,
      tags: [b.track, ...b.tags],
      content: stripMarkdown(b.entry.body),
    })),
    {
      title: 'About — Tsung-Yu (Evan) Chen',
      description: 'Research focus on Diffusion / Deep Generative Models, Multi-Player CFR, Mean Field Games, and background.',
      href: '/about/',
      kind: 'Page',
      tags: ['about', 'diffusion', 'cfr', 'mean-field-games'],
      content: 'Tsung-Yu Evan Chen Diffusion Deep Generative Models Counterfactual Regret Minimization CFR Mean Field Games Vatic Labs VICI NTHU',
    },
  ];

  return new Response(JSON.stringify(docs), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
