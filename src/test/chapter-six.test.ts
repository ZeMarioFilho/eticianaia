import { describe, expect, it } from "vitest";
import { getChapter, getNeighbors } from "@/content/ebook";

describe("Capítulo 6", () => {
  const c = getChapter("capitulo-6")!;
  it("existe após o Capítulo 5 com os cinco blocos em páginas próprias", () => {
    expect(c.number).toBe(6);
    expect(c.title).toBe("Capítulo 6 - Governança, Regulação e IA Responsável");
    expect(c.sections.filter((s) => s.group === "1.4. Blocos temáticos")).toHaveLength(5);
    const last = getChapter("capitulo-5")!.sections.at(-1)!;
    expect(getNeighbors("capitulo-5", last.slug).next?.chapter.slug).toBe("capitulo-6");
  });
  it("termina em 1.11. Para Aprofundar e segue para as Considerações Finais", () => {
    expect(c.sections.at(-1)!.title).toBe("1.11. Para Aprofundar");
    expect(getNeighbors("capitulo-6", c.sections.at(-1)!.slug).next?.section.slug).toBe("consideracoes-finais");
  });
  it("tem os dois debates, os quatro casos reais e as dez atividades como subseções", () => {
    const debates = c.sections.find((s) => s.title.startsWith("1.5."))!;
    expect(debates.subsections.filter((s) => s.title.startsWith("IA EM DEBATE"))).toHaveLength(2);
    const casos = c.sections.find((s) => s.title.startsWith("1.6."))!;
    expect(casos.subsections.filter((s) => s.title.startsWith("CASO REAL"))).toHaveLength(4);
    const atividades = c.sections.find((s) => s.title.startsWith("1.10."))!;
    expect(atividades.subsections.filter((s) => s.title.startsWith("Atividade"))).toHaveLength(10);
  });
});
