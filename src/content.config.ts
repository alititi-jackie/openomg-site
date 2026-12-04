import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    description: z.string(),
    category: z.enum(['trending', 'amazing', 'nature', 'technology', 'engineering', 'innovations', 'culture']),
    tags: z.array(z.string()).default([]),
    coverImage: z.string(),
    coverAlt: z.string(),
    imageCredit: z.string(),
    imageLicense: z.string(),
    author: z.string().default('OpenOMG 编辑部'),
    sourceName: z.string(),
    sourceUrl: z.string().url(),
    references: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    keyPoints: z.array(z.string()).default([]),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    verifiedDate: z.string().optional(),
    featured: z.boolean().default(false),
    hero: z.number().optional(),
    todayOmg: z.boolean().default(false),
    status: z.enum(['draft', 'pending', 'published', 'archived']).default('published'),
  }),
});

const facts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/facts' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    sourceName: z.string(),
    sourceUrl: z.string().url(),
    publishedAt: z.coerce.date(),
    status: z.enum(['draft', 'pending', 'published', 'archived']).default('published'),
  }),
});

const records = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/records' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    recordValue: z.string(),
    holder: z.string(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    coverImage: z.string(),
    coverAlt: z.string(),
    imageCredit: z.string(),
    imageLicense: z.string(),
    verifiedDate: z.string(),
    sourceName: z.string(),
    sourceUrl: z.string().url(),
    references: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    publishedAt: z.coerce.date(),
    status: z.enum(['draft', 'pending', 'published', 'archived']).default('published'),
  }),
});

export const collections = { articles, facts, records };
