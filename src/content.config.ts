import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
 loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
 schema: z.object({
 title: z.string(),
 description: z.string(),
 pubDate: z.coerce.date(),
 updatedDate: z.coerce.date().optional(),
 author: z.string().default("Falcon Ranks Team"),
 category: z.enum([
 "Local SEO",
 "Google Maps",
 "SEO",
 "Web Development",
 "Local Business",
 ]).default("Local SEO"),
 tags: z.array(z.string()).default([]),
 heroImage: z.string().optional(),
 heroImageAlt: z.string().optional(),
 draft: z.boolean().default(false),
 faq: z.array(z.object({
 question: z.string(),
 answer: z.string(),
 })).optional(),
 }),
});

const testimonials = defineCollection({
 loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/testimonials" }),
 schema: z.object({
 clientName: z.string(),
 businessName: z.string(),
 area: z.string(), // e.g. "Dharampeth, Nagpur"
 service: z.string(),
 rating: z.number().min(1).max(5).default(5),
 quote: z.string(),
 date: z.coerce.date().optional(),
 }),
});

export const collections = { blog, testimonials };
