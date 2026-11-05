import { describe, expect, it } from "vitest";
import { searchEbook } from "@/content/search";
import { getLink } from "@/content/links";
import { filterMateriais, materiais } from "@/content/materiais";

describe("conteúdo do portal", () => {
  it("busca encontra termo no corpo do texto, ignorando acentos", () => {
    const hits = searchEbook("discriminacao automatizada");
    expect(hits.some((h) => h.chapterSlug === "capitulo-2")).toBe(true);
  });
  it("material sem link fica em preparação", () => {
    expect(getLink("aula-1-atividade")).toBeNull();
  });
  it("filtra por categoria e aula", () => {
    const r = filterMateriais(materiais, { categoria: "Slides", aula: "aula-1" });
    expect(r.map((m) => m.id)).toEqual(["aula-1-slides"]);
  });
});
describe("e-book em PDF", () => {
  it("e-book completo tem link para download", () => {
    expect(getLink("ebook-pdf")).toMatch(/\.pdf$/);
  });
});
