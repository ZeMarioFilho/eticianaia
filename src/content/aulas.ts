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
  weekday: string | null;
  date: string | null;
  time: string | null;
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
  {
    slug: "aula-2",
    number: 2,
    title: "Viés Algorítmico, Fairness e Discriminação",
    description: "Algoritmos são frequentemente vistos como neutros, mas aprendem com dados históricos produzidos por pessoas, instituições e sistemas que fazem parte de uma sociedade com desigualdades. A aula examina o mito da neutralidade algorítmica: as escolhas humanas por trás dos sistemas, os limites da objetividade matemática e as fontes de viés ao longo do ciclo de vida dos dados e modelos. Discute como o viés se torna discriminação, quem tende a ser mais prejudicado e como isso amplia desigualdades sociais. Em seguida, apresenta Fairness, FAT/ML e os dilemas de definir justiça algorítmica, com casos reais de IA na saúde e no policiamento preditivo. Por fim, reflete sobre responsabilidade social: práticas para desenvolvimento e uso responsável, os limites do sonho de algoritmos neutros e o caminho possível rumo a uma IA mais justa.",
    topics: [
      "O mito da neutralidade algorítmica",
      "As escolhas humanas por trás dos algoritmos",
      "Objetividade matemática não garante justiça",
      "Como algoritmos reproduzem desigualdades",
      "Principais fontes de viés: dados, projeto e uso",
      "Quando o viés se torna discriminação",
      "Quem tende a ser mais prejudicado",
      "Fairness, FAT/ML e as medidas de justiça algorítmica",
      "Casos reais: IA na saúde e policiamento preditivo",
      "Responsabilidade social e práticas para uma IA mais justa",
    ],
    slidesKey: "aula-2-slides",
    materials: [
      { title: "Vídeo-resumo da Aula 02", description: "Síntese da aula em vídeo curto.", linkKey: "aula-2-video-resumo" },
      { title: "Áudio da Aula 02", description: "Os conteúdos da aula em formato de áudio.", linkKey: "aula-2-audio" },
      { title: "Infográfico", description: "Os principais conceitos da aula em uma imagem.", linkKey: "aula-2-infografico" },
      { title: "Mapa mental", description: "A organização dos temas da aula.", linkKey: "aula-2-mapa-mental" },
    ],
    caseStudies: [],
    extras: [],
    isSample: false,
    chapter: 2, weekday: "Quinta", date: "29/10", time: "19h às 22h", status: "disponivel",
  },
  {
    slug: "aula-3",
    number: 3,
    title: "Responsabilidade (Accountability), Transparência (FAT/ML) e Explainable AI (XAI)",
    description: "A aula discute como construir confiança em sistemas inteligentes cujas decisões nem sempre conseguimos compreender. Examina a opacidade das caixas-pretas algorítmicas, seus riscos e as contribuições da Explainable AI (XAI) para tornar decisões mais compreensíveis, incluindo os limites das explicações. Apresenta a transparência como algo que vai além de abrir o código: envolve conhecer dados, critérios, limitações e possibilidades de revisão e contestação. Ao abordar accountability, reflete sobre quem deve responder pelas decisões da IA e sobre a importância de uma supervisão humana significativa. Casos de aplicação, auditoria algorítmica e atividades práticas ajudam a discutir a relação entre eficiência, explicabilidade e responsabilidade social.",
    topics: [
      "Confiança em sistemas inteligentes e decisões automatizadas",
      "Caixas-pretas algorítmicas e os riscos da opacidade",
      "Explainable AI (XAI): decisões compreensíveis",
      "Técnicas e abordagens de explicabilidade",
      "Os limites das explicações algorítmicas",
      "Transparência além da abertura do código",
      "Accountability: responsabilidade e prestação de contas",
      "Supervisão humana e automação acrítica",
      "Auditoria algorítmica e aplicações em decisões sobre pessoas",
      "Eficiência versus transparência e construção de uma IA confiável",
    ],
    slidesKey: "aula-3-slides",
    materials: [
      { title: "Vídeo-resumo da Aula 03", description: "Síntese da aula em vídeo curto.", linkKey: "aula-3-video-resumo" },
      { title: "Áudio da Aula 03", description: "Os conteúdos da aula em formato de áudio.", linkKey: "aula-3-audio" },
      { title: "Infográfico", description: "Os principais conceitos da aula em uma imagem.", linkKey: "aula-3-infografico" },
      { title: "Mapa mental", description: "A organização dos temas da aula.", linkKey: "aula-3-mapa-mental" },
    ],
    caseStudies: [],
    extras: [],
    isSample: false,
    chapter: 3, weekday: "Sexta", date: "30/10", time: "19h às 22h", status: "disponivel",
  },
  {
    slug: "aula-4",
    number: 4,
    title: "Privacidade, Vigilância e LGPD",
    description: "Em uma sociedade orientada por dados, praticamente todas as atividades digitais e físicas geram informações sobre quem somos — localização, pesquisas, compras, redes sociais e biometria —, muitas vezes coletadas de forma silenciosa e praticamente invisível. A aula examina o capitalismo de vigilância descrito por Shoshana Zuboff, em que experiências e comportamentos humanos são traduzidos em dados para prever e influenciar comportamentos e gerar valor econômico, e o perfilamento algorítmico, pelo qual a IA infere interesses, hábitos, rotinas e comportamentos futuros a partir dos rastros digitais. Discute o dilema entre personalização e vigilância, entre a conveniência dos serviços e os riscos de monitoramento contínuo, perda de privacidade e decisões automatizadas. Em seguida, apresenta a LGPD: dados pessoais e dados sensíveis, os princípios do tratamento (finalidade, adequação, necessidade, transparência, segurança, prevenção, responsabilização e não discriminação), as bases legais e o papel do consentimento, os direitos dos titulares e as responsabilidades de controladores e operadores, com a ANPD como órgão fiscalizador. Por fim, analisa casos reais e aplicações — reconhecimento facial e biometria, cidades inteligentes, vazamentos de dados e o caso Cambridge Analytica — e reflete sobre o futuro da privacidade: equilibrar inovação e proteção de direitos, com foco na pessoa humana e em sua dignidade.",
    topics: [
      "A sociedade orientada por dados e os rastros digitais que deixamos",
      "Vigilância digital e capitalismo de vigilância (Shoshana Zuboff)",
      "Perfilamento algorítmico: o que a IA consegue descobrir sobre nós",
      "Personalização ou vigilância: conveniência, riscos e equilíbrio",
      "LGPD: dados pessoais e dados pessoais sensíveis",
      "Os princípios fundamentais da LGPD",
      "Bases legais e consentimento: quando os dados podem ser utilizados",
      "Direitos dos titulares, responsabilidades das organizações e a ANPD",
      "Casos reais: Cambridge Analytica, reconhecimento facial, vazamentos e cidades inteligentes",
      "O futuro da privacidade: segurança, liberdade e autonomia",
    ],
    slidesKey: "aula-4-slides",
    materials: [
      { title: "Vídeo-resumo da Aula 04", description: "Síntese da aula em vídeo curto.", linkKey: "aula-4-video-resumo" },
      { title: "Áudio da Aula 04", description: "Os conteúdos da aula em formato de áudio.", linkKey: "aula-4-audio" },
      { title: "Infográfico", description: "Os principais conceitos da aula em uma imagem.", linkKey: "aula-4-infografico" },
      { title: "Mapa mental", description: "A organização dos temas da aula.", linkKey: "aula-4-mapa-mental" },
    ],
    caseStudies: [],
    extras: [],
    isSample: false,
    chapter: 4, weekday: "Sábado", date: "31/10", time: "08h às 12h", status: "disponivel",
  },
  {
    slug: "aula-5",
    number: 5,
    title: "IA, Trabalho e Transformação Profissional",
    description: "A inteligência artificial já é capaz de redigir textos, analisar documentos, interpretar dados, elaborar códigos e gerar imagens — tarefas que antes exigiam horas de trabalho humano. A aula parte de uma pergunta que mudou: não é apenas quem será substituído, mas como o trabalho será transformado. Percorre a passagem da Revolução Industrial à revolução da IA, distinguindo automação operacional e automação cognitiva, e discute o que pode ser automatizado e o que ainda exige capacidades humanas, como julgamento, criatividade, compreensão de contexto e sensibilidade ética. Apresenta os copilotos digitais e o trabalho híbrido humano-algoritmo em profissões como saúde, direito, educação e programação. Examina também os riscos da dependência cognitiva e da terceirização intelectual, a importância do pensamento crítico e das novas competências, e como o acesso desigual à IA, à formação e às oportunidades pode ampliar a exclusão profissional. Por fim, reflete sobre o futuro do trabalho e do humano: criatividade, julgamento, autonomia e responsabilidade como escolhas individuais, organizacionais e sociais.",
    topics: [
      "Uma nova realidade profissional: substituição ou transformação?",
      "Da Revolução Industrial à revolução da inteligência artificial",
      "Automação operacional e automação cognitiva",
      "O que pode ser automatizado e o que exige capacidades humanas",
      "Copilotos digitais, produtividade e trabalho híbrido humano-algoritmo",
      "Profissões em transformação: saúde, direito, educação e programação",
      "Dependência cognitiva, terceirização intelectual e pensamento crítico",
      "Novas competências, requalificação e aprendizagem ao longo da vida",
      "Desigualdade, exclusão tecnológica e acesso às oportunidades da IA",
      "O futuro do trabalho: criatividade, julgamento, autonomia e responsabilidade",
    ],
    slidesKey: "aula-5-slides",
    materials: [
      { title: "Vídeo-resumo da Aula 05", description: "Síntese da aula em vídeo curto.", linkKey: "aula-5-video-resumo" },
      { title: "Áudio da Aula 05", description: "Os conteúdos da aula em formato de áudio.", linkKey: "aula-5-audio" },
      { title: "Infográfico", description: "Os principais conceitos da aula em uma imagem.", linkKey: "aula-5-infografico" },
      { title: "Mapa mental", description: "A organização dos temas da aula.", linkKey: "aula-5-mapa-mental" },
    ],
    caseStudies: [],
    extras: [],
    isSample: false,
    chapter: 5, weekday: "Sábado", date: "31/10", time: "13h às 17h", status: "disponivel",
  },
  {
    slug: "aula-6",
    number: 6,
    title: "Governança, Regulação e IA Responsável",
    description: "Quem deve decidir os limites da inteligência artificial, supervisionar seus usos e responder quando algo dá errado? A aula apresenta a governança como responsabilidade compartilhada entre governos, organizações, desenvolvedores e sociedade. Discute os princípios de uma IA responsável — direitos humanos, sustentabilidade, inclusão, transparência, justiça, accountability e supervisão humana — e a regulação no mundo, com a abordagem baseada em riscos do AI Act europeu e a construção da regulamentação brasileira. Examina como transformar ética em práticas organizacionais: cultura ética, gestão de riscos, auditoria, documentação, monitoramento e prestação de contas. Ressalta a importância de compreender, questionar e intervir em decisões automatizadas, cuja responsabilidade não desaparece com a automação. Casos de reconhecimento facial, AI Act e princípios da UNESCO orientam o debate sobre inovação, liberdade e proteção da sociedade. Ao final, reflete sobre os futuros possíveis da IA como resultado de escolhas humanas e da participação social.",
    topics: [
      "Governança de IA: quem decide, supervisiona e responde",
      "Responsabilidade compartilhada e accountability",
      "Princípios de IA responsável: direitos humanos, sustentabilidade, inclusão, transparência e justiça",
      "AI Act europeu e regulação baseada em níveis de risco",
      "Regulamentação brasileira: inovação e proteção de direitos",
      "Governança organizacional: cultura ética, políticas, processos e controles",
      "Gestão de riscos, auditoria, documentação e monitoramento",
      "Supervisão humana: compreender, questionar e intervir em decisões automatizadas",
      "Casos reais: reconhecimento facial, AI Act e princípios da UNESCO",
      "Futuros possíveis da IA: participação social, liberdade e proteção da sociedade",
    ],
    slidesKey: "aula-6-slides",
    materials: [
      { title: "Vídeo-resumo da Aula 06", description: "Síntese da aula em vídeo curto.", linkKey: "aula-6-video-resumo" },
      { title: "Áudio da Aula 06", description: "Os conteúdos da aula em formato de áudio.", linkKey: "aula-6-audio" },
      { title: "Infográfico", description: "Os principais conceitos da aula em uma imagem.", linkKey: "aula-6-infografico" },
      { title: "Mapa mental", description: "A organização dos temas da aula.", linkKey: "aula-6-mapa-mental" },
    ],
    caseStudies: [],
    extras: [],
    isSample: false,
    chapter: 6, weekday: "Quinta", date: "05/11", time: "19h às 22h", status: "disponivel",
  },
];

export const aulasDisponiveis = aulas.filter((a) => a.status === "disponivel");

export const getAula = (slug: string) => aulasDisponiveis.find((a) => a.slug === slug);
