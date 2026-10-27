import { describe, expect, it } from "vitest";
import { chapters, getNeighbors, getSection } from "@/content/ebook";

describe("encerramento do e-book", () => {
  it("fica depois do Capítulo 6 com as duas páginas finais", () => {
    expect(chapters.at(-1)?.slug).toBe("encerramento");
    expect(chapters.at(-1)?.sections.map((s) => s.slug)).toEqual(["consideracoes-finais", "referencias-gerais"]);
    expect(getNeighbors("encerramento", "consideracoes-finais").prev?.chapter.slug).toBe("capitulo-6");
  });
  it("traz as 18 referências e a pergunta final", () => {
    expect(getSection("encerramento", "referencias-gerais")?.markdown.split("\n").filter((l) => l.startsWith("- "))).toHaveLength(18);
    expect(getSection("encerramento", "consideracoes-finais")?.markdown).toContain("Que tipo de sociedade desejamos construir com a Inteligência Artificial?");
  });
});
