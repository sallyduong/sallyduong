import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per project in src/content/work/. Adding a project = adding a file.
const work = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			oneLiner: z.string(),
			tags: z.array(z.string()),
			year: z.string().optional(),
			order: z.number(),
			// Optional cover image (path relative to the .md file). Without one, a typographic cover is drawn.
			cover: image().optional(),
			coverAlt: z.string().default(''),
			// Optional live demo shown inline on the project page (a path under public/ or a full URL).
			embed: z.string().optional(),
			links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
			// Featured projects show on the homepage. Everything shows on /archive.
			featured: z.boolean().default(false),
			draft: z.boolean().default(false),
		}),
});

export const collections = { work };
