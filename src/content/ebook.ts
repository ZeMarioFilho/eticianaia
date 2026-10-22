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

/** Primeira página de leitura ("Começar a leitura"): `start` da abertura, senão o primeiro tópico. */
export const readingStart: Topic | undefined =
  topics.find((t) => t.chapter.startSlug === t.section.slug) ?? topics[0];

/** Endereço antigo de seção → novo slug (ex.: blocos-tematicos → bloco 1). */
export const getRedirect = (c: string, s: string) => getChapter(c)?.redirects[s];

/** Localiza a página de um capítulo que contém uma âncora (para links antigos com #). */
export function findAnchor(c: string, anchor: string): { secao: string; hash?: string } | undefined {
  const ch = getChapter(c);
  if (!ch || !anchor) return undefined;
  for (const s of ch.sections) {
    if (s.slug === anchor) return { secao: s.slug };
    if (s.subsections.some((x) => x.id === anchor)) return { secao: s.slug, hash: anchor };
  }
  return undefined;
}
