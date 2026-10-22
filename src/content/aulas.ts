/** Aulas da disciplina. Conteúdo marcado como exemplo. Adicione novas aulas a esta lista. */
export type AulaResource = { title: string; description?: string; linkKey: string };
export type Aula = {
  slug: string;
  number: number;
  title: string;
  description: string;
  topics: string[];
  slidesKey?: string;
  caseStudies: AulaResource[];
  extras: AulaResource[];
  isSample: boolean;
};

export const aulas: Aula[] = [
  {
    slug: "aula-1",
    number: 1,
    title: "Aula 1 — Título de exemplo",
    description: "[Exemplo] Descrição breve da aula, a ser substituída pelo conteúdo real.",
    topics: ["[Exemplo] Conteúdo abordado 1", "[Exemplo] Conteúdo abordado 2", "[Exemplo] Conteúdo abordado 3"],
    slidesKey: "aula-1-slides",
    caseStudies: [{ title: "[Exemplo] Estudo de caso", description: "Descrição a definir.", linkKey: "aula-1-estudo-caso" }],
    extras: [{ title: "[Exemplo] Vídeo complementar", linkKey: "aula-1-video" }],
    isSample: true,
  },
];

export const getAula = (slug: string) => aulas.find((a) => a.slug === slug);
