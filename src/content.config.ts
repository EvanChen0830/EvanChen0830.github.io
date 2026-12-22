import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string().default('Note'),
    accent: z.enum(['feat', 'label', 'ticker', 'time', 'guide']).default('feat'),
    tags: z.array(z.string()).default([]),
    math: z.boolean().default(true),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    pdf: z.string().optional(),
  }),
});

export const collections = { notes };
