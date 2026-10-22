/**
 * Conteúdo do e-book. ATENÇÃO: o texto abaixo é DE EXEMPLO (placeholder),
 * não é o texto original. Substitua pelo conteúdo real preservando títulos e estrutura.
 * Para adicionar um capítulo, basta incluir um novo objeto em `chapters`.
 */
export type Subsection = { id: string; title: string; paragraphs: string[] };
export type Section = { slug: string; title: string; paragraphs: string[]; subsections: Subsection[] };
export type Chapter = { slug: string; number: number; title: string; intro: string[]; sections: Section[] };

export const EBOOK_IS_SAMPLE = true;
export const EBOOK_PDF_KEY = "ebook-pdf";

const ph = (t: string) =>
  `[Texto de exemplo] Este parágrafo ocupa o lugar do conteúdo original sobre ${t}. Ele será substituído quando o e-book for integrado.`;

export const chapters: Chapter[] = [
  {
    slug: "capitulo-1",
    number: 1,
    title: "Capítulo 1 — Título de exemplo",
    intro: [ph("a apresentação do capítulo 1")],
    sections: [
      {
        slug: "secao-1-1",
        title: "1.1 Seção de exemplo",
        paragraphs: [ph("a seção 1.1"), "[Texto de exemplo] Palavras para testar a busca: transparência, responsabilidade, sociedade."],
        subsections: [
          { id: "subsecao-1-1-1", title: "1.1.1 Subseção de exemplo", paragraphs: [ph("a subseção 1.1.1")] },
          { id: "subsecao-1-1-2", title: "1.1.2 Subseção de exemplo", paragraphs: [ph("a subseção 1.1.2")] },
        ],
      },
      {
        slug: "secao-1-2",
        title: "1.2 Seção de exemplo",
        paragraphs: [ph("a seção 1.2"), "[Texto de exemplo] Palavras para testar a busca: viés algorítmico, privacidade."],
        subsections: [],
      },
    ],
  },
  {
    slug: "capitulo-2",
    number: 2,
    title: "Capítulo 2 — Título de exemplo",
    intro: [ph("a apresentação do capítulo 2")],
    sections: [
      {
        slug: "secao-2-1",
        title: "2.1 Seção de exemplo",
        paragraphs: [ph("a seção 2.1"), "[Texto de exemplo] Palavras para testar a busca: governança, regulação, ética."],
        subsections: [{ id: "subsecao-2-1-1", title: "2.1.1 Subseção de exemplo", paragraphs: [ph("a subseção 2.1.1")] }],
      },
      { slug: "secao-2-2", title: "2.2 Seção de exemplo", paragraphs: [ph("a seção 2.2")], subsections: [] },
    ],
  },
];

export type Topic = { chapter: Chapter; section: Section };
export const topics: Topic[] = chapters.flatMap((chapter) => chapter.sections.map((section) => ({ chapter, section })));

export const getChapter = (slug: string) => chapters.find((c) => c.slug === slug);
export const getSection = (c: string, s: string) => getChapter(c)?.sections.find((x) => x.slug === s);
export function getNeighbors(c: string, s: string) {
  const i = topics.findIndex((t) => t.chapter.slug === c && t.section.slug === s);
  return { prev: i > 0 ? topics[i - 1] : undefined, next: i >= 0 && i < topics.length - 1 ? topics[i + 1] : undefined };
}
