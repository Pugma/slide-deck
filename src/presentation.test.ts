import { expect, it } from "vitest";
import { metadataSchema, readPresentation } from "./presentation";

it.each([
  ["2024/0229/HTML-demo", "HTML-demo", "html", "index.html", "/talks/2024/0229-HTML-demo"],
  ["2026/0101/.pdf_demo", ".pdf_demo", "pdf", "slides.pdf", "/talks/2026/0101-.pdf_demo"],
])("reads %s", (id, slug, format, filename, pathname) => {
  const data = { title: "Example", description: "A talk" };
  const filePath = `fixtures/${id}/metadata.yaml`;
  const talk = readPresentation({ id, data, filePath }, "/talks/");
  expect(talk).toMatchObject({
    slug,
    pathname,
    metadata: data,
    source: { format, sourcePath: `fixtures/${id}/${filename}` },
  });
});

it("trims metadata and keeps the talk format separate from the file type", () => {
  expect(
    metadataSchema.parse({
      title: " 入門 ",
      description: " 説明 ",
      tags: { format: "lt", topics: [" HTML "] },
    }),
  ).toEqual({
    title: "入門",
    description: "説明",
    tags: { format: "lt", topics: ["HTML"] },
  });
});
