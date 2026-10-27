import { describe, expect, it } from "vitest";
import { getChapter, getNeighbors } from "@/content/ebook";

describe("Capítulo 5", () => {
  const c = getChapter("capitulo-5")!;
  it("existe após o Capítulo 4 com os cinco blocos em páginas próprias", () => {
    expect(c.number).toBe(5);
    expect(c.title).toBe("Capítulo 5 - IA, Trabalho e Transformação Profissional");
    expect(c.sections.filter((s) => s.group === "1.4. Blocos temáticos")).toHaveLength(5);
    const last = getChapter("capitulo-4")!.sections.at(-1)!;
    expect(getNeighbors("capitulo-4", last.slug).next?.chapter.slug).toBe("capitulo-5");
  });
  it("termina em 1.11. Para Aprofundar", () => {
    expect(c.sections.at(-1)!.title).toBe("1.11. Para Aprofundar");
  });
  it("tem os quatro casos reais e as dez atividades como subseções", () => {
    const casos = c.sections.find((s) => s.title.startsWith("1.6."))!;
    expect(casos.subsections.filter((s) => s.title.startsWith("CASO REAL"))).toHaveLength(4);
    const atividades = c.sections.find((s) => s.title.startsWith("1.10."))!;
    expect(atividades.subsections.filter((s) => s.title.startsWith("Atividade"))).toHaveLength(10);
  });
});
