import { describe, expect, it } from "vitest";
import { getChapter, getNeighbors } from "@/content/ebook";

describe("Capítulo 4", () => {
  const c = getChapter("capitulo-4")!;
  it("existe após o Capítulo 3 com os quatro blocos em páginas próprias", () => {
    expect(c.number).toBe(4);
    expect(c.title).toBe("Capítulo 4 - Privacidade, Vigilância e LGPD");
    expect(c.sections.filter((s) => s.group === "1.4. Blocos temáticos")).toHaveLength(4);
    const last = getChapter("capitulo-3")!.sections.at(-1)!;
    expect(getNeighbors("capitulo-3", last.slug).next?.chapter.slug).toBe("capitulo-4");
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
