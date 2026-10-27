import { QueryClient } from "@tanstack/react-query";
import { createHash } from "node:crypto";
import revisedMarkdown from "@/content/ebook/capitulo-1.md?raw";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { chapters, findAnchor, getChapter, getNeighbors, getRedirect, readingStart, topics } from "@/content/ebook";
import { markdownToPlain, parseChapterMarkdown } from "@/content/ebook-parser";
import { buildIndex, searchEbook } from "@/content/search";

const cap1 = getChapter("capitulo-1");
const abertura = getChapter("abertura");
if (!cap1 || !abertura) throw new Error("Capítulos obrigatórios ausentes");
const wordsOf = (c: NonNullable<typeof cap1>) =>
  markdownToPlain(c.sections.flatMap((s) => [s.title, s.markdown, ...s.subsections.flatMap((x) => [x.title, x.markdown])]).join(" ")).split(" ").length;

const BLOCOS = [
  "bloco-1-ia-como-infraestrutura-invisivel",
  "bloco-2-dados-poder-e-capitalismo-de-vigilancia",
  "bloco-3-ia-generativa-e-a-nova-relacao-com-o-conhecimento",
  "bloco-4-transformacao-social-e-institucional",
];

describe("Capítulo 1 em Markdown", () => {
  it("é lido do arquivo com título e número do original", () => {
    expect(cap1.title).toBe("Capítulo 1 - IA, Sociedade e Poder Algorítmico");
    expect(cap1.number).toBe(1);
    expect(cap1.isSample).toBe(false);
  });

  it("tem as páginas na ordem original, com os 4 blocos como páginas próprias", () => {
    expect(cap1.sections.map((s) => s.title)).toEqual([
      "1.1. Grande pergunta do capítulo",
      "1.2. Objetivos de aprendizagem",
      "1.3. Abertura provocativa",
      "1.4.1. Bloco 1 - IA Como Infraestrutura Invisível",
      "1.4.2. Bloco 2 - Dados, Poder e Capitalismo de Vigilância",
      "1.4.3. Bloco 3 - IA Generativa e a Nova Relação com o Conhecimento",
      "1.4.4. Bloco 4 - Transformação Social e Institucional",
      "1.5. IA em Debate",
      "1.6. Casos reais/aplicações",
      "1.7. Fechamento conceitual",
      "1.8. Perguntas para discussão",
      "1.9. Sugestões de atividade/interação com IA",
      "1.10. PARA APROFUNDAR",
    ]);
    expect(cap1.sections.filter((s) => s.group === "1.4. Blocos temáticos").map((s) => s.slug)).toEqual(BLOCOS);
  });

  it("mantém reflexões sem números e remissões aos debates conforme o PDF revisado", () => {
    expect(cap1.sections.flatMap((s) => s.subsections).filter((x) => x.major)).toEqual([]);
    const b2 = cap1.sections.find((s) => s.slug === BLOCOS[1]);
    expect(b2?.subsections.at(-1)?.title).toBe("Reflexão crítica");
    expect(b2?.subsections.at(-1)?.markdown).toContain('Ver o item “IA EM DEBATE #1” - Título:');
    const b3 = cap1.sections.find((s) => s.slug === BLOCOS[2]);
    expect(b3?.subsections.at(-1)?.markdown).toContain('Ver o item “IA EM DEBATE #2” - Título:');
  });

  it("lista os subtítulos sem numeração como âncoras estáveis do bloco", () => {
    const b1 = cap1.sections.find((s) => s.slug === BLOCOS[0]);
    expect(b1?.subsections.map((x) => x.title)).toEqual(["A Presença Invisível da IA", "Da Busca à Recomendação Automatizada", "Plataformas Digitais e Comportamento", "Reflexão crítica", "IA como Infraestrutura Social"]);
    expect(b1?.subsections[0]?.id).toBe("a-presenca-invisivel-da-ia");
  });

  it("gera endereços únicos após a revisão da numeração", () => {
    const slugs = cap1.sections.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("preserva o texto integral (10.4 mil palavras) sem duplicar", () => {
    const w = wordsOf(cap1);
    expect(w).toBeGreaterThan(10300);
    expect(w).toBeLessThan(10500);
  });

  it("preserva todas as palavras conferidas no PDF revisado, sem alterações ou duplicação", () => {
    const body = revisedMarkdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
    const plain = body.replace(/^#{1,6}\s+/gm, "").replace(/^\s*(?:-|\d+\.)\s+/gm, "").replace(/\*\*/g, "").split(/\s+/).filter(Boolean).join(" ");
    expect(plain.split(" ")).toHaveLength(10401);
    expect(createHash("sha256").update(plain).digest("hex")).toBe("0d233329bc60b2357e59dc318a3267327ba47943207783c937e6143bf6fb8dfd");
  });

  it("organiza debates, casos, atividades e referências com a numeração revisada", () => {
    const numbers = (slug: string) => cap1.sections.find((s) => s.slug === slug)?.subsections.map((s) => s.title.split(" ")[0]);
    expect(numbers("ia-em-debate")).toEqual(["1.5.1.", "1.5.2."]);
    expect(numbers("casos-reais-aplicacoes")).toEqual(["1.6.1.", "1.6.2.", "1.6.3.", "1.6.4."]);
    expect(numbers("sugestoes-de-atividade-interacao-com-ia")).toEqual(["1.9.1.", "1.9.2.", "1.9.3.", "1.9.4.", "1.9.5.", "1.9.6."]);
    expect(numbers("para-aprofundar")).toEqual(["1.10.1.", "1.10.2."]);
  });

  it("separa os parágrafos confirmados pelo PDF", () => {
    const all = cap1.sections.flatMap((s) => [s.markdown, ...s.subsections.map((x) => x.markdown)]).join("\n");
    for (const start of [
      "Isso altera profundamente a relação entre seres humanos e tecnologia.",
      "Os algoritmos reorganizam padrões aprendidos",
      "O conceito de organizações data-driven",
      "Os usuários raramente percebem:",
      "De fato, existe conveniência nesse modelo.",
      "Porque, em uma sociedade capaz de automatizar",
      "Durante um dia, observe:",
    ]) {
      expect(all).toMatch(new RegExp(`(^|\\n\\n)${start.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));
    }
  });
});

describe("Abertura", () => {
  it("vem antes do Capítulo 1, sem número de capítulo", () => {
    expect(chapters.map((c) => c.slug)).toEqual(["abertura", "capitulo-1", "capitulo-2", "capitulo-3", "capitulo-4", "capitulo-5", "capitulo-6", "encerramento"]);
    expect(abertura.isFront).toBe(true);
    expect(abertura.sections.map((s) => s.slug)).toEqual(["folha-de-rosto", "apresentacao", "introducao"]);
  });

  it("preserva o texto integral (1.298 palavras do PDF)", () => {
    expect(wordsOf(abertura)).toBe(1298);
  });

  it("'Começar a leitura' abre a Apresentação", () => {
    expect(readingStart?.chapter.slug).toBe("abertura");
    expect(readingStart?.section.slug).toBe("apresentacao");
  });
});

describe("navegação", () => {
  it("segue Abertura → Capítulo 1 → Capítulo 2", () => {
    expect(topics.map((t) => t.chapter.slug).filter((s, i, a) => a.indexOf(s) === i)).toEqual(["abertura", "capitulo-1", "capitulo-2", "capitulo-3", "capitulo-4", "capitulo-5", "capitulo-6", "encerramento"]);
    expect(getNeighbors("abertura", "introducao").next?.section.slug).toBe("grande-pergunta-do-capitulo");
    expect(getNeighbors("capitulo-1", "abertura-provocativa").next?.section.slug).toBe(BLOCOS[0]);
    expect(getNeighbors("capitulo-1", BLOCOS[3] ?? "").next?.section.slug).toBe("ia-em-debate");
    expect(getNeighbors("capitulo-1", "para-aprofundar").next?.chapter.slug).toBe("capitulo-2");
  });

  it("endereço antigo blocos-tematicos aponta para o Bloco 1", () => {
    expect(getRedirect("capitulo-1", "blocos-tematicos")).toBe(BLOCOS[0]);
  });

  it("a página editorial removida no PDF revisado redireciona ao fechamento", () => {
    expect(getRedirect("capitulo-1", "reflexoes-criticas")).toBe("fechamento-conceitual");
    expect(getNeighbors("capitulo-1", "casos-reais-aplicacoes").next?.section.title).toBe("1.7. Fechamento conceitual");
  });

  it("âncoras antigas encontram o bloco correto", () => {
    expect(findAnchor("capitulo-1", BLOCOS[1] ?? "")).toEqual({ secao: BLOCOS[1] });
    expect(findAnchor("capitulo-1", "capitalismo-de-vigilancia")).toEqual({ secao: BLOCOS[1], hash: "capitalismo-de-vigilancia" });
    expect(findAnchor("capitulo-1", "ia-em-debate-2")?.secao).toBe("ia-em-debate");
  });

  it("as novas rotas existem no roteador", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const path of ["/ebook/abertura/apresentacao", `/ebook/capitulo-1/${BLOCOS[0]}`, "/ebook/capitulo-1/blocos-tematicos"]) {
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe("/ebook/$capitulo/$secao");
    }
  });
});

describe("parser e índice de busca", () => {
  it("separa seções (##) e subseções (###), mantendo #### no texto", () => {
    const c = parseChapterMarkdown("---\nslug: x\nnumber: 9\n---\n# T\n\nIntro\n\n## A\n\ntexto a\n\n### B\n\n#### C\n\ntexto c\n");
    expect(c.intro).toBe("Intro");
    expect(c.sections[0]?.markdown).toBe("texto a");
    expect(c.sections[0]?.subsections[0]?.markdown).toContain("#### C");
  });

  it("o índice não contém marcações Markdown", () => {
    const text = buildIndex().map((e) => e.text).join(" ");
    expect(text).not.toMatch(/\*\*|^#|\n- /m);
  });

  it("busca texto em negrito e sem acentos no Capítulo 1, apontando para o bloco", () => {
    const hits = searchEbook("usuarios estao escolhendo livremente");
    expect(hits.some((h) => h.chapterSlug === "capitulo-1" && h.anchor)).toBe(true);
    const deep = searchEbook("criatividade recombinativa");
    expect(deep.some((h) => h.sectionSlug === BLOCOS[2] && h.anchor === "criatividade-autoria-e-confianca")).toBe(true);
  });

  it("busca encontra texto da abertura", () => {
    expect(searchEbook("Boa leitura").some((h) => h.chapterSlug === "abertura" && h.sectionSlug === "apresentacao")).toBe(true);
  });

  it("busca encontra Shoshana Zuboff em mais de um ponto", () => {
    expect(searchEbook("Shoshana Zuboff").length).toBeGreaterThanOrEqual(2);
  });

  it("capítulo 2 enviado pelo autor substitui o exemplo", () => {
    expect(getChapter("capitulo-2")?.isSample).toBe(false);
  });
});
