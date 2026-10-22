export const ebookEntry = {
  to: "/ebook/$capitulo/$secao" as const,
  params: { capitulo: "abertura", secao: "folha-de-rosto" },
};

export function initialClosedChapters(chapters: readonly { slug: string; isFront?: boolean }[]) {
  return Object.fromEntries(chapters.map((chapter) => [chapter.slug, !chapter.isFront]));
}