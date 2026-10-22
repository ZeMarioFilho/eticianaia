/** Biblioteca de materiais. Os endereços ficam em links.ts. */
export const categorias = ["E-book", "Slides", "Estudos de caso", "Leituras", "Atividades", "Vídeos"] as const;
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
  { id: "ebook", title: "E-book completo (PDF)", description: "Versão original em PDF do e-book da disciplina.", category: "E-book", related: "Todos os capítulos", linkKey: "ebook-pdf", date: "2026-10-01" },
  { id: "aula-1-slides", title: "[Exemplo] Slides da Aula 1", description: "Apresentação utilizada na Aula 1.", category: "Slides", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-slides", date: "2026-10-08" },
  { id: "aula-1-caso", title: "[Exemplo] Estudo de caso da Aula 1", description: "Estudo de caso discutido em aula.", category: "Estudos de caso", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-estudo-caso", date: "2026-10-08" },
  { id: "aula-1-atividade", title: "[Exemplo] Atividade da Aula 1", description: "Exercício proposto para a Aula 1.", category: "Atividades", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-atividade", date: "2026-10-09" },
  { id: "aula-1-video", title: "[Exemplo] Vídeo da Aula 1", description: "Vídeo utilizado durante a aula.", category: "Vídeos", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-video", date: "2026-10-09", external: true },
];

export function filterMateriais(list: Material[], f: { categoria?: string | undefined; aula?: string | undefined }) {
  return list.filter((m) => (!f.categoria || m.category === f.categoria) && (!f.aula || m.aula === f.aula));
}

export const recentes = (n = 3) => [...materiais].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);
