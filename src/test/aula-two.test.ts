import { describe, expect, it } from "vitest";
import { getAula } from "@/content/aulas";
import { getLink } from "@/content/links";

describe("Aula 02", () => {
  it("cadastra a aula Viés Algorítmico, Fairness e Discriminação", () => {
    const aula = getAula("aula-2");
    expect(aula?.title).toBe("Viés Algorítmico, Fairness e Discriminação");
    expect(aula?.isSample).toBe(false);
    expect(aula?.chapter).toBe(2);
  });

  it("lista os conteúdos abordados da aula", () => {
    const topics = getAula("aula-2")?.topics ?? [];
    expect(topics.length).toBeGreaterThanOrEqual(8);
    expect(topics).toContain("O mito da neutralidade algorítmica");
    expect(topics).toContain("Fairness, FAT/ML e as medidas de justiça algorítmica");
  });

  it("disponibiliza o PDF dos slides enviado pelo autor", () => {
    expect(getLink(getAula("aula-2")?.slidesKey)).toMatch(/\/aula-02-slides\.pdf$/);
  });

  it("inclui vídeo-resumo, áudio, infográfico e mapa mental na aula e nos materiais", async () => {
    const { materiais } = await import("@/content/materiais");
    const keys = ["aula-2-video-resumo", "aula-2-audio", "aula-2-infografico", "aula-2-mapa-mental"];
    expect(getAula("aula-2")?.materials.map((m) => m.linkKey)).toEqual(keys);
    for (const k of keys) {
      expect(getLink(k)).toMatch(/^\/__l5e\/assets-v1\//);
      expect(materiais.some((m) => m.linkKey === k && m.aula === "aula-2")).toBe(true);
    }
  });

  it("não tem estudos de caso nem complementares cadastrados", () => {
    const aula = getAula("aula-2");
    expect(aula?.caseStudies).toEqual([]);
    expect(aula?.extras).toEqual([]);
  });
});
