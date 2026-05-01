import { defineCollection } from "astro:content";
import { glob } from 'astro/loaders';
import {z} from "astro/zod";

const artworks = defineCollection({
  loader: glob({ base: './src/content/artworks', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(["divers", "textiles", "dessins", "photographie"]), // define here the categories allowed
    coverImage: z.string(), // path like "/public/images/..."
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string().optional(),
  }),
});

export const collections = { artworks, pages };



