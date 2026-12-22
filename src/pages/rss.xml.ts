import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';
import { getAllBlogPosts, getAllProjects } from '../lib/content';

export async function GET(context: APIContext) {
  const [projects, posts] = await Promise.all([getAllProjects(), getAllBlogPosts()]);

  const items = [
    ...projects.map((p) => ({
      title: `[Project] ${p.title}`,
      description: p.description,
      pubDate: p.date,
      link: p.href,
      categories: [p.trackLabel, ...p.topics],
    })),
    ...posts.map((b) => ({
      title: b.title,
      description: b.description,
      pubDate: b.date,
      link: b.href,
      categories: [b.trackLabel, ...b.tags],
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${SITE.fullName} — Research Projects & Blog`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
  });
}
