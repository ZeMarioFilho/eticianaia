/** Biblioteca de materiais. Os endereços ficam em links.ts. */
export const categorias = ["Plano de ensino", "E-book", "Slides", "Estudos de caso", "Leituras", "Atividades", "Vídeos", "Áudios", "Infográficos e mapas"] as const;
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
  { id: "aula-6-slides", title: "Slides da Aula 06 — Governança, Regulação e IA Responsável", description: "Slides originais da Aula 06 em PDF.", category: "Slides", aula: "aula-6", related: "Aula 6", linkKey: "aula-6-slides", date: "2026-11-05" },
  { id: "aula-6-video-resumo", title: "Vídeo-resumo da Aula 06", description: "Vídeo curto com a síntese da Aula 06.", category: "Vídeos", aula: "aula-6", related: "Aula 6", linkKey: "aula-6-video-resumo", date: "2026-11-05", external: true },
  { id: "aula-6-audio", title: "Áudio da Aula 06", description: "Versão em áudio com os conteúdos da Aula 06.", category: "Áudios", aula: "aula-6", related: "Aula 6", linkKey: "aula-6-audio", date: "2026-11-05", external: true },
  { id: "aula-6-infografico", title: "Infográfico da Aula 06", description: "Infográfico com os principais conceitos da Aula 06.", category: "Infográficos e mapas", aula: "aula-6", related: "Aula 6", linkKey: "aula-6-infografico", date: "2026-11-05", external: true },
  { id: "aula-6-mapa-mental", title: "Mapa mental da Aula 06", description: "Mapa mental com a organização dos temas da Aula 06.", category: "Infográficos e mapas", aula: "aula-6", related: "Aula 6", linkKey: "aula-6-mapa-mental", date: "2026-11-05", external: true },
  { id: "aula-5-slides", title: "Slides da Aula 05 — IA, Trabalho e Transformação Profissional", description: "Slides originais da Aula 05 em PDF.", category: "Slides", aula: "aula-5", related: "Aula 5", linkKey: "aula-5-slides", date: "2026-11-05" },
  { id: "aula-5-video-resumo", title: "Vídeo-resumo da Aula 05", description: "Vídeo curto com a síntese da Aula 05.", category: "Vídeos", aula: "aula-5", related: "Aula 5", linkKey: "aula-5-video-resumo", date: "2026-11-05", external: true },
  { id: "aula-5-audio", title: "Áudio da Aula 05", description: "Versão em áudio com os conteúdos da Aula 05.", category: "Áudios", aula: "aula-5", related: "Aula 5", linkKey: "aula-5-audio", date: "2026-11-05", external: true },
  { id: "aula-5-infografico", title: "Infográfico da Aula 05", description: "Infográfico com os principais conceitos da Aula 05.", category: "Infográficos e mapas", aula: "aula-5", related: "Aula 5", linkKey: "aula-5-infografico", date: "2026-11-05", external: true },
  { id: "aula-5-mapa-mental", title: "Mapa mental da Aula 05", description: "Mapa mental com a organização dos temas da Aula 05.", category: "Infográficos e mapas", aula: "aula-5", related: "Aula 5", linkKey: "aula-5-mapa-mental", date: "2026-11-05", external: true },
  { id: "aula-4-slides", title: "Slides da Aula 04 — Privacidade, Vigilância e LGPD", description: "Slides originais da Aula 04 em PDF.", category: "Slides", aula: "aula-4", related: "Aula 4", linkKey: "aula-4-slides", date: "2026-10-31" },
  { id: "aula-4-video-resumo", title: "Vídeo-resumo da Aula 04", description: "Vídeo curto com a síntese da Aula 04.", category: "Vídeos", aula: "aula-4", related: "Aula 4", linkKey: "aula-4-video-resumo", date: "2026-10-31", external: true },
  { id: "aula-4-audio", title: "Áudio da Aula 04", description: "Versão em áudio com os conteúdos da Aula 04.", category: "Áudios", aula: "aula-4", related: "Aula 4", linkKey: "aula-4-audio", date: "2026-10-31", external: true },
  { id: "aula-4-infografico", title: "Infográfico da Aula 04", description: "Infográfico com os principais conceitos da Aula 04.", category: "Infográficos e mapas", aula: "aula-4", related: "Aula 4", linkKey: "aula-4-infografico", date: "2026-10-31", external: true },
  { id: "aula-4-mapa-mental", title: "Mapa mental da Aula 04", description: "Mapa mental com a organização dos temas da Aula 04.", category: "Infográficos e mapas", aula: "aula-4", related: "Aula 4", linkKey: "aula-4-mapa-mental", date: "2026-10-31", external: true },
  { id: "aula-3-slides", title: "Slides da Aula 03 — Responsabilidade (Accountability), Transparência (FAT/ML) e Explainable AI (XAI)", description: "Slides originais da Aula 03 em PDF.", category: "Slides", aula: "aula-3", related: "Aula 3", linkKey: "aula-3-slides", date: "2026-10-31" },
  { id: "aula-3-video-resumo", title: "Vídeo-resumo da Aula 03", description: "Vídeo curto com a síntese da Aula 03.", category: "Vídeos", aula: "aula-3", related: "Aula 3", linkKey: "aula-3-video-resumo", date: "2026-10-31", external: true },
  { id: "aula-3-audio", title: "Áudio da Aula 03", description: "Versão em áudio com os conteúdos da Aula 03.", category: "Áudios", aula: "aula-3", related: "Aula 3", linkKey: "aula-3-audio", date: "2026-10-31", external: true },
  { id: "aula-3-infografico", title: "Infográfico da Aula 03", description: "Infográfico com os principais conceitos da Aula 03.", category: "Infográficos e mapas", aula: "aula-3", related: "Aula 3", linkKey: "aula-3-infografico", date: "2026-10-31", external: true },
  { id: "aula-3-mapa-mental", title: "Mapa mental da Aula 03", description: "Mapa mental com a organização dos temas da Aula 03.", category: "Infográficos e mapas", aula: "aula-3", related: "Aula 3", linkKey: "aula-3-mapa-mental", date: "2026-10-31", external: true },
  { id: "plano-de-ensino", title: "Plano de Ensino da disciplina (PDF)", description: "Ementa, conteúdo programático e bibliografia básica.", category: "Plano de ensino", related: "Todas as aulas", linkKey: "plano-ensino-pdf", date: "2026-10-26" },
  { id: "ebook", title: "E-book completo (PDF)", description: "Versão original em PDF do e-book da disciplina.", category: "E-book", related: "Todos os capítulos", linkKey: "ebook-pdf", date: "2026-10-01" },
  { id: "aula-1-slides", title: "Slides da Aula 01 — IA, Sociedade e Poder Algorítmico", description: "Slides originais da Aula 01 em PDF.", category: "Slides", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-slides", date: "2026-10-23" },
  { id: "aula-1-video-resumo", title: "Vídeo-resumo da Aula 01", description: "Vídeo curto com a síntese da Aula 01.", category: "Vídeos", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-video-resumo", date: "2026-10-29", external: true },
  { id: "aula-1-audio", title: "Áudio da Aula 01", description: "Versão em áudio com os conteúdos da Aula 01.", category: "Áudios", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-audio", date: "2026-10-29", external: true },
  { id: "aula-1-infografico", title: "Infográfico da Aula 01", description: "Infográfico com os principais conceitos da Aula 01.", category: "Infográficos e mapas", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-infografico", date: "2026-10-29", external: true },
  { id: "aula-1-mapa-mental", title: "Mapa mental da Aula 01", description: "Mapa mental com a organização dos temas da Aula 01.", category: "Infográficos e mapas", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-mapa-mental", date: "2026-10-29", external: true },
  { id: "aula-2-slides", title: "Slides da Aula 02 — Viés Algorítmico, Fairness e Discriminação", description: "Slides originais da Aula 02 em PDF.", category: "Slides", aula: "aula-2", related: "Aula 2", linkKey: "aula-2-slides", date: "2026-10-30" },
  { id: "aula-2-video-resumo", title: "Vídeo-resumo da Aula 02", description: "Vídeo curto com a síntese da Aula 02.", category: "Vídeos", aula: "aula-2", related: "Aula 2", linkKey: "aula-2-video-resumo", date: "2026-10-30", external: true },
  { id: "aula-2-audio", title: "Áudio da Aula 02", description: "Versão em áudio com os conteúdos da Aula 02.", category: "Áudios", aula: "aula-2", related: "Aula 2", linkKey: "aula-2-audio", date: "2026-10-30", external: true },
  { id: "aula-2-infografico", title: "Infográfico da Aula 02", description: "Infográfico com os principais conceitos da Aula 02.", category: "Infográficos e mapas", aula: "aula-2", related: "Aula 2", linkKey: "aula-2-infografico", date: "2026-10-30", external: true },
  { id: "aula-2-mapa-mental", title: "Mapa mental da Aula 02", description: "Mapa mental com a organização dos temas da Aula 02.", category: "Infográficos e mapas", aula: "aula-2", related: "Aula 2", linkKey: "aula-2-mapa-mental", date: "2026-10-30", external: true },
  { id: "aula-1-atividade", title: "[Exemplo] Atividade da Aula 1", description: "Exercício proposto para a Aula 1.", category: "Atividades", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-atividade", date: "2026-10-09" },
  { id: "aula-1-video-bolhas", title: "Beware online ‘filter bubbles’ — Eli Pariser", description: "Sugestão de vídeo TED sobre bolhas de informação e personalização.", category: "Vídeos", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-video-bolhas", date: "2026-10-23", external: true },
  { id: "aula-1-video-vigilancia", title: "The Rise of Surveillance Capitalism — Mark Weinstein", description: "Sugestão de vídeo TEDx sobre dados pessoais, privacidade e poder.", category: "Vídeos", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-video-vigilancia", date: "2026-10-23", external: true },
  { id: "aula-1-video-pensamento", title: "How to Build your Critical AI Thinking Wheel? — Alex Jaimes", description: "Sugestão de vídeo TEDx sobre pensamento crítico no uso da IA.", category: "Vídeos", aula: "aula-1", related: "Aula 1", linkKey: "aula-1-video-pensamento", date: "2026-10-23", external: true },
];

export function filterMateriais(list: Material[], f: { categoria?: string | undefined; aula?: string | undefined }) {
  return list.filter((m) => (!f.categoria || m.category === f.categoria) && (!f.aula || m.aula === f.aula));
}

export const recentes = (n = 3) => [...materiais].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);
