// src/content/config.ts
import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.string().default("/og-default.png"),
    date: z.coerce.date(),
    author: z.string().default("RentersRente.no"),
    category: z.string().default("Sparing"),
  }),
});

export const collections = { blog };
