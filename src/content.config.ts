import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const fields = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  cover: z.string().optional(),
  draft: z.boolean().default(false),
  pending: z.boolean().default(false),
  example: z.boolean().default(false),
})

export const collections = {
  posts: defineCollection({
    loader: glob({ base: './content/posts', pattern: '**/*.md' }),
    schema: fields,
  }),
  projects: defineCollection({
    loader: glob({ base: './content/projects', pattern: '**/*.md' }),
    schema: fields.extend({
      demo: z.url().optional(),
      repo: z.url().optional(),
      video: z.string().optional(),
      poster: z.string().optional(),
      report: z.string().optional(),
    }),
  }),
}
