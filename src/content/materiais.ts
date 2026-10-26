/** Biblioteca de materiais. Os endereços ficam em links.ts. */
export const categorias = ["Plano de ensino", "E-book", "Slides", "Estudos de caso", "Leituras", "Atividades", "Vídeos"] as const;
export type Categoria = (typeof categorias)[number];

export type Material = {
  id: string;
  title: string;
  description: string;
  category: Categoria;
  aula?: string; // slug da aula
  related?: string; // rótulo do capítulo/aula relacionado
  linkKey: string;
  date: string; // ISO
  external?: boolean; // link para abrir (ex.: vídeo) em vez de baixar
};

export const materiais: Material[] = [
  { id: "plano-de-ensino", title: "Plano de Ensino da disciplina (PDF)", description: "Ementa, conteúdo programático e bibliografia básica.", category: "Plano de ensino", related: "Todas as aulas", linkKey: "plano-ensino-pdf", date: "2026-10-26" },
  { id: "ebook", title: "E-book completo (PDF)", description: "Versão original em PDF do e-book da disciplina.", category: "E-book", related: "Todos os capítulos", linkKey: "ebook-pdf", date: "2026-10-01" },
  { id: "aula-1-slides", title: "Slides da Aula 01 — IA, Sociedade e Poder Algorítmico", description: "Slides originais da Aula 01 em PDF.", category: "Slides", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-slides", date: "2026-10-23" },
  { id: "aula-1-atividade", title: "[Exemplo] Atividade da Aula 1", description: "Exercício proposto para a Aula 1.", category: "Atividades", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-atividade", date: "2026-10-09" },
  { id: "aula-1-video-bolhas", title: "Beware online ‘filter bubbles’ — Eli Pariser", description: "Sugestão de vídeo TED sobre bolhas de informação e personalização.", category: "Vídeos", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-video-bolhas", date: "2026-10-23", external: true },
  { id: "aula-1-video-vigilancia", title: "The Rise of Surveillance Capitalism — Mark Weinstein", description: "Sugestão de vídeo TEDx sobre dados pessoais, privacidade e poder.", category: "Vídeos", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-video-vigilancia", date: "2026-10-23", external: true },
  { id: "aula-1-video-pensamento", title: "How to Build your Critical AI Thinking Wheel? — Alex Jaimes", description: "Sugestão de vídeo TEDx sobre pensamento crítico no uso da IA.", category: "Vídeos", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-video-pensamento", date: "2026-10-23", external: true },
];

export function filterMateriais(list: Material[], f: { categoria?: string | undefined; aula?: string | undefined }) {
  return list.filter((m) => (!f.categoria || m.category === f.categoria) && (!f.aula || m.aula === f.aula));
}

export const recentes = (n = 3) => [...materiais].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);
