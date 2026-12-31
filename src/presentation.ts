import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { z } from "astro/zod";
import { parsePresentationDate } from "./parsePresentationDate";

const text = z.string().trim().min(1);

export const metadataSchema = z.strictObject({
  title: text,
  description: text,
  tags: z
    .strictObject({
      format: z.enum(["lt", "session"]).optional(),
      topics: z
        .array(text)
        .refine((topics) => new Set(topics).size === topics.length, "Duplicate topic")
        .optional(),
    })
    .optional(),
});

export function parseSlug(value: string): string {
  if (!/^[A-Za-z0-9._~-]+$/.test(value) || value === "." || value === "..") {
    throw new RangeError(`Invalid presentation slug: ${value}`);
  }
  return value;
}

function readSource(directory: string) {
  const html = join(directory, "index.html");
  const pdf = join(directory, "slides.pdf");
  const hasHtml = existsSync(html);
  if (hasHtml === existsSync(pdf)) {
    throw new Error(`${directory}: expected exactly one of index.html or slides.pdf`);
  }
  return hasHtml
    ? { format: "html" as const, sourcePath: html }
    : { format: "pdf" as const, sourcePath: pdf };
}

type MetadataEntry = {
  id: string;
  filePath?: string;
  data: z.infer<typeof metadataSchema>;
};

export function readPresentation({ id, filePath, data }: MetadataEntry, base: string) {
  if (!filePath) throw new Error(`Missing metadata path for ${id}`);
  const [year, monthDay, name] = id.split("/");
  const date = parsePresentationDate(year, monthDay);
  const slug = parseSlug(name);
  return {
    date,
    slug,
    pathname: `${base.replace(/\/$/, "")}/${year}/${monthDay}-${slug}`,
    metadata: data,
    source: readSource(dirname(filePath)),
  };
}
