import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';
import { getAllArticles } from '../lib/content';

export async function GET(context: APIContext) {
  const articles = await getAllArticles();
  return rss({
    title: `${SITE.fullName} — Research Notes`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: articles.map((article) => ({
      title: article.title,
      description: article.description,
      pubDate: article.date,
      link: article.href,
      categories: [article.stageLabel, ...article.tags],
    })),
  });
}
