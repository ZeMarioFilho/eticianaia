import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { chapters, findAnchor, getChapter, getNeighbors, getRedirect, readingStart, topics } from "@/content/ebook";
import { markdownToPlain, parseChapterMarkdown } from "@/content/ebook-parser";
import { buildIndex, searchEbook } from "@/content/search";

const cap1 = getChapter("capitulo-1")!;
const abertura = getChapter("abertura")!;
const wordsOf = (c: typeof cap1) =>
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
      "1.4.5. Bloco 3 - IA Generativa e a Nova Relação com o Conhecimento",
      "1.4.6. Bloco 4 - Transformação Social e Institucional",
      "1.2. IA em Debate",
      "1.3. Casos reais/aplicações",
      "1.4. Reflexões críticas",
      "1.5. Fechamento conceitual",
      "1.6. Perguntas para discussão",
      "1.7. Sugestões de atividade/interação com IA",
      "1.8. PARA APROFUNDAR",
    ]);
    expect(cap1.sections.filter((s) => s.group === "1.4. Blocos temáticos").map((s) => s.slug)).toEqual(BLOCOS);
  });

  it("mantém os itens curtos no fim do bloco anterior, em destaque", () => {
    const majors = (slug: string) => cap1.sections.find((s) => s.slug === slug)!.subsections.filter((x) => x.major).map((x) => x.title);
    expect(majors(BLOCOS[1]!)).toEqual(["1.4.3. Reflexão crítica", "1.4.4. IA EM DEBATE #1"]);
    expect(majors(BLOCOS[2]!)).toEqual(["1.1.1. IA EM DEBATE #2"]);
    expect(majors(BLOCOS[0]!)).toEqual([]);
    expect(majors(BLOCOS[3]!)).toEqual([]);
  });

  it("lista os itens 1.4.x.x como âncoras do bloco", () => {
    const b1 = cap1.sections.find((s) => s.slug === BLOCOS[0])!;
    expect(b1.subsections.map((x) => x.title.split(" ")[0])).toEqual(["1.4.1.1.", "1.4.1.2.", "1.4.1.3.", "1.4.1.4.", "1.4.1.5."]);
  });

  it("gera endereços únicos mesmo com numeração repetida no original", () => {
    const slugs = cap1.sections.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("preserva o texto integral (10.4 mil palavras) sem duplicar", () => {
    const w = wordsOf(cap1);
    expect(w).toBeGreaterThan(10300);
    expect(w).toBeLessThan(10500);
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
    expect(chapters.map((c) => c.slug)).toEqual(["abertura", "capitulo-1", "capitulo-2"]);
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
    expect(topics.map((t) => t.chapter.slug).filter((s, i, a) => a.indexOf(s) === i)).toEqual(["abertura", "capitulo-1", "capitulo-2"]);
    expect(getNeighbors("abertura", "introducao").next?.section.slug).toBe("grande-pergunta-do-capitulo");
    expect(getNeighbors("capitulo-1", "abertura-provocativa").next?.section.slug).toBe(BLOCOS[0]);
    expect(getNeighbors("capitulo-1", BLOCOS[3]!).next?.section.slug).toBe("ia-em-debate");
    expect(getNeighbors("capitulo-1", "para-aprofundar").next?.chapter.slug).toBe("capitulo-2");
  });

  it("endereço antigo blocos-tematicos aponta para o Bloco 1", () => {
    expect(getRedirect("capitulo-1", "blocos-tematicos")).toBe(BLOCOS[0]);
  });

  it("âncoras antigas encontram o bloco correto", () => {
    expect(findAnchor("capitulo-1", BLOCOS[1]!)).toEqual({ secao: BLOCOS[1] });
    expect(findAnchor("capitulo-1", "capitalismo-de-vigilancia")).toEqual({ secao: BLOCOS[1], hash: "capitalismo-de-vigilancia" });
    expect(findAnchor("capitulo-1", "ia-em-debate-2")?.secao).toBe(BLOCOS[2]);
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
    expect(c.sections[0]!.markdown).toBe("texto a");
    expect(c.sections[0]!.subsections[0]!.markdown).toContain("#### C");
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

  it("capítulo 2 continua marcado como exemplo", () => {
    expect(getChapter("capitulo-2")?.isSample).toBe(true);
  });
});
