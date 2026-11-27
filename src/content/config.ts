import { defineCollection, z } from 'astro:content';

const base = z.object({
  title: z.string(),
  description: z.string(),
  publishDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  draft: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
  // Search-only overrides. The page keeps title and description as its visible
  // headline and standfirst; these go in <title> and the meta description.
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export const collections = {
  insights: defineCollection({
    type: 'content',
    schema: base.extend({
      author: z.string().default('Wychwood Partners'),
    }),
  }),

  frameworks: defineCollection({
    type: 'content',
    schema: z.object({
      title: z.string(),
      description: z.string(),
      publishDate: z.coerce.date().optional(),
      draft: z.boolean().default(false),
      order: z.number().optional(),
      frameworkName: z.string().optional(),
      summary: z.string().optional(),
      cta: z.string().optional(),
      seoTitle: z.string().optional(),
      seoDescription: z.string().optional(),
    }),
  }),

  'case-studies': defineCollection({
    type: 'content',
    schema: base.extend({
      order: z.number().optional(),
      client: z.string().optional(),
      industry: z.string().optional(),
      stage: z.string().optional(),
      outcomes: z.array(z.string()).default([]),
    }),
  }),
};
