import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const quant = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/quant' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    stage: z.enum([
      'universe',
      'factor',
      'feature-evaluation',
      'model',
      'alpha-evaluation',
    ]),
    tags: z.array(z.string()).default([]),
    math: z.boolean().default(true),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    order: z.number().optional(),
    pdf: z.string().optional(),
  }),
});

const ml = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ml' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    math: z.boolean().default(true),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { quant, ml };
