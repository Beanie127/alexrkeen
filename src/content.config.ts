import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { file, glob } from "astro/loaders";

const quotes = defineCollection({
  loader: file("src/collections/quotes.json"),
  schema: z.object({
    author: z.string(),
    source: z.string().optional(),
    url: z.string().optional(),
    category: z.string().optional(),
  }),
});

const blogs = defineCollection({
  loader: file("src/collections/feeds/feeds.json"),
  schema: z.object({
    id: z.string(),
    items: z.array(
      z.object({
        id: z.string(),
        xmlUrl: z.string(),
        htmlUrl: z.string(),
        description: z.union([z.string(), z.null()]),
      }),
    ),
  }),
});

const recipes = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/collections/recipes" }),
  schema: z.object({
    name: z.string(),
    speed: z.enum(["quick", "moderate", "slow"]),
    tags: z.array(z.string()).optional(),
    tools: z.array(z.string()),
    ingredients: z.array(z.string()),
    directions: z.array(z.string()),
  }),
});

export const collections = { quotes, blogs, recipes };
