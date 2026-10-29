/** Aulas da disciplina e seus recursos complementares. */
export type AulaResource = { title: string; description?: string; linkKey: string };
export type Aula = {
  slug: string;
  number: number;
  title: string;
  description: string;
  topics: string[];
  slidesKey?: string;
  materials: AulaResource[];
  caseStudies: AulaResource[];
  extras: AulaResource[];
  isSample: boolean;
  chapter: number;
  weekday: string;
  date: string;
  time: string;
  status: "disponivel" | "em-construcao";
};

export const aulas: Aula[] = [
  {
    slug: "aula-1",
    number: 1,
    title: "IA, Sociedade e Poder Algorítmico",
    description: "A inteligência artificial integra silenciosamente atividades cotidianas, de buscas e recomendações a deslocamentos, consumo e decisões financeiras. Mais do que automatizar tarefas, ela funciona como infraestrutura sociotécnica: medeia o acesso à informação e participa da organização de comportamentos e relações sociais. Ao analisar cliques, preferências e tempo de uso, plataformas personalizam experiências e antecipam interesses, atendendo também a objetivos de engajamento, retenção e monetização da atenção. A aula discute como recomendações influenciam escolhas, como dados e infraestrutura concentram poder e quais desafios surgem para a autonomia, a privacidade e a responsabilidade social. A expansão da IA generativa acrescenta a reflexão sobre autoria, criatividade e pensamento crítico: ampliar capacidades humanas ou terceirizar parte do pensamento?",
    topics: [
      "IA como infraestrutura invisível da vida cotidiana",
      "Da busca ativa à recomendação automatizada",
      "Dados, perfis comportamentais e personalização",
      "Economia da atenção e objetivos das plataformas",
      "Bolhas algorítmicas, diversidade informacional e influência",
      "Poder das plataformas, opacidade e concentração de dados",
      "Autonomia, vigilância e responsabilidade social",
      "IA generativa, autoria, criatividade e pensamento crítico",
    ],
    slidesKey: "aula-1-slides",
    materials: [
      { title: "Vídeo-resumo da Aula 01", description: "Síntese da aula em vídeo curto.", linkKey: "aula-1-video-resumo" },
      { title: "Áudio da Aula 01", description: "Os conteúdos da aula em formato de áudio.", linkKey: "aula-1-audio" },
      { title: "Infográfico", description: "Os principais conceitos da aula em uma imagem.", linkKey: "aula-1-infografico" },
      { title: "Mapa mental", description: "A organização dos temas da aula.", linkKey: "aula-1-mapa-mental" },
    ],
    caseStudies: [],
    extras: [
      { title: "Beware online ‘filter bubbles’ — Eli Pariser (TED)", description: "Sugestão de vídeo: personalização de notícias e resultados, diversidade de perspectivas e debate público.", linkKey: "aula-1-video-bolhas" },
      { title: "The Rise of Surveillance Capitalism — Mark Weinstein (TEDx)", description: "Sugestão de vídeo: coleta e monetização de dados pessoais, privacidade e poder das plataformas.", linkKey: "aula-1-video-vigilancia" },
      { title: "How to Build your Critical AI Thinking Wheel? — Alex Jaimes (TEDx)", description: "Sugestão de vídeo: pensamento crítico no uso da IA e reflexão sobre decisões mediadas por algoritmos.", linkKey: "aula-1-video-pensamento" },
    ],
    isSample: false,
    chapter: 1, weekday: "Sexta", date: "23/10", time: "19h às 22h", status: "disponivel",
  },
  ...([
    [2, "Viés Algorítmico, Fairness e Discriminação", "Quinta", "29/10", "19h às 22h"],
    [3, "Responsabilidade (Accountability), Transparência (FAT/ML) e Explainable AI (XAI)", "Sexta", "30/10", "19h às 22h"],
    [4, "Privacidade, Vigilância e LGPD", "Sábado", "31/10", "08h às 12h"],
    [5, "IA, Trabalho e Transformação Profissional", "Sábado", "31/10", "13h às 17h"],
    [6, "Governança, Regulação e IA Responsável", "Quinta", "05/11", "19h às 22h"],
  ] as const).map(([n, title, weekday, date, time]): Aula => ({
    slug: `aula-${n}`, number: n, title, description: "", topics: [], materials: [], caseStudies: [], extras: [],
    isSample: false, chapter: n, weekday, date, time, status: "em-construcao",
  })),
];

export const aulasDisponiveis = aulas.filter((a) => a.status === "disponivel");

export const getAula = (slug: string) => aulasDisponiveis.find((a) => a.slug === slug);
