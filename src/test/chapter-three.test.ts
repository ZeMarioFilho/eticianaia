import { describe, expect, it } from "vitest";
import { getChapter, getNeighbors } from "@/content/ebook";

describe("Capítulo 3", () => {
  const c = getChapter("capitulo-3")!;
  it("existe após o Capítulo 2 com os quatro blocos em páginas próprias", () => {
    expect(c.number).toBe(3);
    expect(c.sections.filter((s) => s.group === "1.4. Blocos temáticos")).toHaveLength(4);
    const last = getChapter("capitulo-2")!.sections.at(-1)!;
    expect(getNeighbors("capitulo-2", last.slug).next?.chapter.slug).toBe("capitulo-3");
  });
  it("termina em 1.11. Para Aprofundar", () => {
    expect(c.sections.at(-1)!.title).toBe("1.11. Para Aprofundar");
  });
});
