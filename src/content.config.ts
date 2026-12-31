import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { metadataSchema } from "./presentation";

const presentations = defineCollection({
  loader: glob({
    base: process.env.SLIDES_DIR ?? "slides",
    pattern: ["*/*/*/metadata.yaml", "*/*/.*/metadata.yaml"],
    generateId: ({ entry }) => entry.slice(0, -"/metadata.yaml".length),
  }),
  schema: metadataSchema,
});

export const collections = { presentations };
