/** Aulas da disciplina e seus recursos complementares. */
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
    caseStudies: [],
    extras: [
      { title: "Beware online ‘filter bubbles’ — Eli Pariser (TED)", description: "Sugestão de vídeo: personalização de notícias e resultados, diversidade de perspectivas e debate público.", linkKey: "aula-1-video-bolhas" },
      { title: "The Rise of Surveillance Capitalism — Mark Weinstein (TEDx)", description: "Sugestão de vídeo: coleta e monetização de dados pessoais, privacidade e poder das plataformas.", linkKey: "aula-1-video-vigilancia" },
      { title: "How to Build your Critical AI Thinking Wheel? — Alex Jaimes (TEDx)", description: "Sugestão de vídeo: pensamento crítico no uso da IA e reflexão sobre decisões mediadas por algoritmos.", linkKey: "aula-1-video-pensamento" },
    ],
    isSample: false,
  },
];

export const getAula = (slug: string) => aulas.find((a) => a.slug === slug);
