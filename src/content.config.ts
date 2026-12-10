import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { companies } from './data/site';

// Case studies: one Markdown file per project in src/content/projects/.
// The file name is the URL slug (/projects/<slug>/) — legacy slugs must not change.
// Structure mirrors the current site: intro + Role/Team/Scope, then three chapters,
// each opened by a visual (placeholders now, animated Figma-built visuals later).
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(), // one line: meta description
    intro: z.array(z.string()).default([]), // paragraphs under the title
    company: z.enum(Object.keys(companies) as [keyof typeof companies]),
    sector: z.string(),
    // Home card, under the title: what the project covered, plain and concrete (no slogans).
    descriptor: z.string(),
    years: z.string().optional(),
    order: z.number(), // position on the home page and /projects
    role: z.string().optional(),
    team: z.string().optional(),
    teamSize: z.string().optional(),
    scope: z.array(z.string()).default([]),
    // Exactly three when written; blank lines split a chapter into paragraphs.
    chapters: z.array(z.string()).max(3).default([]),
    // Copy not written yet: noindex, and the chapters show "to come".
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
