/**
 * Conteúdo do e-book. Cada capítulo é um arquivo Markdown em `src/content/ebook/`.
 * Para adicionar um capítulo, crie um novo `.md` com o cabeçalho (slug, number, title, sample).
 */
import { parseChapterMarkdown, type Chapter } from "./ebook-parser";

export type { Chapter, Section, Subsection } from "./ebook-parser";

export const EBOOK_PDF_KEY = "ebook-pdf";

const files = import.meta.glob("./ebook/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export const chapters: Chapter[] = Object.values(files)
  .map(parseChapterMarkdown)
  .sort((a, b) => a.number - b.number);

export type Topic = { chapter: Chapter; section: Chapter["sections"][number] };
export const topics: Topic[] = chapters.flatMap((chapter) => chapter.sections.map((section) => ({ chapter, section })));

export const getChapter = (slug: string) => chapters.find((c) => c.slug === slug);
export const getSection = (c: string, s: string) => getChapter(c)?.sections.find((x) => x.slug === s);
export function getNeighbors(c: string, s: string) {
  const i = topics.findIndex((t) => t.chapter.slug === c && t.section.slug === s);
  return { prev: i > 0 ? topics[i - 1] : undefined, next: i >= 0 && i < topics.length - 1 ? topics[i + 1] : undefined };
}
