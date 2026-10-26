import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import source from "@/content/ebook/capitulo-2.md?raw";
import { getChapter, getNeighbors, getRedirect, findAnchor } from "@/content/ebook";
import { buildIndex, searchEbook } from "@/content/search";

const chapter = getChapter("capitulo-2");
if (!chapter) throw new Error("Capítulo 2 ausente");
const blocks = [
  "bloco-1-o-mito-da-neutralidade-algoritmica",
  "bloco-2-como-algoritmos-reproduzem-desigualdades",
  "bloco-3-fairness-fat-ml-e-justica-algoritmica",
  "bloco-4-responsabilidade-social-e-ia",
];

describe("Capítulo 2 original", () => {
  it("identifica o capítulo real e mantém a numeração interna do PDF", () => {
    expect(chapter.number).toBe(2);
    expect(chapter.isSample).toBe(false);
    expect(chapter.title).toBe("Capítulo 2 - Viés Algorítmico, Fairness e Discriminação");
    expect(chapter.sections.map((s) => s.title.split(" ")[0])).toEqual([
      "1.1.", "1.2.", "1.3.", "1.4.1.", "1.4.2.", "1.4.3.", "1.4.4.", "1.5.", "1.6.", "1.7.", "1.8.", "1.9.", "1.10.",
    ]);
  });

  it("preserva todas as palavras comparadas com o PDF, na mesma ordem", () => {
    const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
    const plain = body.replace(/^#{1,6} +|^\s*- +/gm, "").replace(/<[^>]+>/g, "").replace(/\*\*/g, "").split(/\s+/).filter(Boolean).join(" ");
    expect(plain.split(" ")).toHaveLength(8661);
    expect(createHash("sha256").update(plain).digest("hex")).toBe("8a5c26b92a26eb80791f14054c78bb069ce5fedd55ca8f83b6c6e124c5c38ce5");
  });

  it("divide os quatro blocos sem perder a ordem e o agrupamento", () => {
    expect(chapter.sections.filter((s) => s.group === "1.4. Blocos temáticos").map((s) => s.slug)).toEqual(blocks);
    expect(getRedirect("capitulo-2", "blocos-tematicos")).toBe(blocks[0]);
    expect(getNeighbors("capitulo-1", "para-aprofundar").next?.section.slug).toBe("grande-pergunta-do-capitulo");
    expect(getNeighbors("capitulo-2", "abertura-provocativa").next?.section.slug).toBe(blocks[0]);
    for (let i = 0; i < blocks.length - 1; i++) {
      expect(getNeighbors("capitulo-2", blocks[i] ?? "").next?.section.slug).toBe(blocks[i + 1]);
    }
    expect(getNeighbors("capitulo-2", blocks[3] ?? "").next?.section.slug).toBe("ia-em-debate");
    expect(getNeighbors("capitulo-2", "para-aprofundar").next?.chapter.slug).toBe("capitulo-3");
  });

  it("mantém sete atividades, três casos reais e quinze perguntas", () => {
    expect(chapter.sections.find((s) => s.slug === "sugestoes-de-atividade-interacao-com-ia")?.subsections).toHaveLength(7);
    expect(chapter.sections.find((s) => s.slug === "casos-reais-aplicacoes")?.subsections).toHaveLength(3);
    expect(chapter.sections.find((s) => s.slug === "perguntas-para-discussao")?.markdown.match(/^\d+\)/gm)).toHaveLength(15);
  });

  it("busca ignora marcação dos destaques e encontra a âncora de fairness", () => {
    expect(buildIndex().map((x) => x.text).join(" ")).not.toMatch(/data-tone|<mark/);
    expect(searchEbook("sub-representacao de dados").some((h) => h.chapterSlug === "capitulo-2" && h.sectionSlug === "casos-reais-aplicacoes")).toBe(true);
    expect(findAnchor("capitulo-2", "o-que-e-fairness")).toEqual({ secao: blocks[2], hash: "o-que-e-fairness" });
  });
});