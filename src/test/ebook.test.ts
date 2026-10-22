import { describe, expect, it } from "vitest";
import { chapters, getChapter } from "@/content/ebook";
import { markdownToPlain, parseChapterMarkdown } from "@/content/ebook-parser";
import { buildIndex, searchEbook } from "@/content/search";

const cap1 = getChapter("capitulo-1")!;

describe("Capítulo 1 em Markdown", () => {
  it("é lido do arquivo com título e número do original", () => {
    expect(cap1.title).toBe("Capítulo 1 - IA, Sociedade e Poder Algorítmico");
    expect(cap1.number).toBe(1);
    expect(cap1.isSample).toBe(false);
  });

  it("contém todas as seções de nível 2 do PDF, na ordem original", () => {
    expect(cap1.sections.map((s) => s.title)).toEqual([
      "1.1. Grande pergunta do capítulo",
      "1.2. Objetivos de aprendizagem",
      "1.3. Abertura provocativa",
      "1.4. Blocos temáticos",
      "1.2. IA em Debate",
      "1.3. Casos reais/aplicações",
      "1.4. Reflexões críticas",
      "1.5. Fechamento conceitual",
      "1.6. Perguntas para discussão",
      "1.7. Sugestões de atividade/interação com IA",
      "1.8. PARA APROFUNDAR",
    ]);
  });

  it("gera endereços únicos mesmo com numeração repetida no original", () => {
    const slugs = cap1.sections.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("contém as subseções dos blocos e os quatro casos reais", () => {
    const blocos = cap1.sections.find((s) => s.title.startsWith("1.4. Blocos"))!;
    expect(blocos.subsections.filter((s) => s.title.includes("Bloco"))).toHaveLength(4);
    const casos = cap1.sections.find((s) => s.title.startsWith("1.3. Casos"))!;
    expect(casos.subsections).toHaveLength(4);
  });

  it("preserva o texto integral (10.4 mil palavras)", () => {
    const all = cap1.sections.flatMap((s) => [s.title, s.markdown, ...s.subsections.flatMap((x) => [x.title, x.markdown])]).join(" ");
    const words = markdownToPlain(all).split(" ").length;
    expect(words).toBeGreaterThan(10300);
  });

  it("capítulo 2 continua marcado como exemplo", () => {
    expect(getChapter("capitulo-2")?.isSample).toBe(true);
    expect(chapters.map((c) => c.slug)).toEqual(["capitulo-1", "capitulo-2"]);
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

  it("busca texto em negrito e sem acentos no Capítulo 1", () => {
    const hits = searchEbook("usuarios estao escolhendo livremente");
    expect(hits.some((h) => h.chapterSlug === "capitulo-1" && h.anchor)).toBe(true);
  });

  it("busca encontra Shoshana Zuboff em mais de um ponto", () => {
    expect(searchEbook("Shoshana Zuboff").length).toBeGreaterThanOrEqual(2);
  });
});
