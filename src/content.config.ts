import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const films = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/films' }),
  schema: z.object({
    title: z.string(),
    director: z.string().optional(),
    year: z.number().optional(),
    order: z.number().default(100),
    format: z.string().optional(),
    duration: z.number().optional(),
    poster: z.string().optional(),
    leadImage: z.string().optional(),
    banner: z.string().optional(),
    synopsis: z.string().optional(),
    featured: z.boolean().default(false),
    originalTitle: z.string().optional(),
    screenwriter: z.string().optional(),
    producers: z.array(z.string()).default([]),
    productionCompany: z.string().optional(),
    cast: z.array(z.string()).default([]),
    coProducers: z.array(z.string()).default([]),
    sales: z.string().optional(),
    trailerUrl: z.string().optional(),
    imdbUrl: z.string().optional(),
    instagramUrl: z.string().optional(),
    websiteUrl: z.string().optional(),
    status: z.string().optional(),
    festivals: z.array(z.string()).default([]),
    stills: z.array(z.string()).default([]),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    intro: z.string().default(''),
    paragraphs: z.array(z.string()).default([]),
    mission: z.string().optional(),
    instagramUrl: z.string().url().optional(),
    email: z.string().optional(),
    address: z.string().optional(),
    phone: z.string().optional(),
    year: z.number().optional(),
    websiteUrl: z.string().url().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

const people = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/people' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    portrait: z.string().optional(),
    bio: z.array(z.string()).default([]),
    email: z.string().optional(),
    order: z.number().default(100),
  }),
});

export const collections = { films, pages, people };
