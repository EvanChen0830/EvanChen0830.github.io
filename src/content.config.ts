import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const accentEnum = z.enum(['feat', 'label', 'ticker', 'time', 'guide']);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    abstract: z.string().optional(),
    date: z.coerce.date(),
    year: z.string().optional(),
    status: z.enum(['Active', 'Preprint', 'Published', 'In Progress', 'Open-Source']).default('Active'),
    venue: z.string().default('Research Project'),
    authors: z.string().default('Tsung-Yu (Evan) Chen'),
    track: z.enum(['diffusion', 'cfr-mfg']),
    topics: z.array(z.string()).default([]),
    accent: accentEnum.optional(),
    /** Set true to surface this project in the nturll.xyz-style Research Highlights section */
    highlight: z.boolean().default(true),
    order: z.number().optional(),
    /** Inline SVG diagram path relative to src/assets/diagrams/ */
    diagram: z.string().optional(),
    /** Static teaser image path under public/ (e.g. /images/project-teaser.webp) */
    image: z.string().optional(),
    mediaAlt: z.string().optional(),
    keyResults: z.array(z.string()).default([]),
    links: z
      .array(
        z.object({
          label: z.string(),
          href: z.string(),
          external: z.boolean().optional(),
        })
      )
      .default([]),
    /** `showcase`: a page of large films (ShowcaseLayout) instead of the academic project page */
    page: z.enum(['project', 'showcase']).default('project'),
    math: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    track: z.enum(['diffusion', 'cfr-mfg', 'notes']).default('notes'),
    series: z.string().optional(),
    accent: accentEnum.optional(),
    tags: z.array(z.string()).default([]),
    math: z.boolean().default(true),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    pdf: z.string().optional(),
  }),
});

export const collections = { projects, blog };
