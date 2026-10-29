import { describe, expect, it } from "vitest";
import { getAula } from "@/content/aulas";
import { getLink } from "@/content/links";

describe("Aula 01 do autor", () => {
  it("cadastra a aula real IA, Sociedade e Poder Algorítmico", () => {
    const aula = getAula("aula-1");
    expect(aula?.title).toBe("IA, Sociedade e Poder Algorítmico");
    expect(aula?.isSample).toBe(false);
  });

  it("retira os estudos de caso da Aula 01", () => {
    expect(getAula("aula-1")?.caseStudies).toEqual([]);
  });

  it("disponibiliza o PDF dos slides enviado pelo autor", () => {
    expect(getLink(getAula("aula-1")?.slidesKey)).toMatch(/\/aula-01-slides\.pdf$/);
  });

  it("fornece sugestões de vídeos com endereços reais configurados", () => {
    const videos = getAula("aula-1")?.extras ?? [];
    expect(videos.length).toBeGreaterThanOrEqual(3);
    for (const video of videos) expect(getLink(video.linkKey)).toMatch(/^https:\/\//);
  });
});
describe("Materiais de estudo da Aula 01", () => {
  it("inclui vídeo-resumo, áudio, infográfico e mapa mental na aula e nos materiais", async () => {
    const { materiais } = await import("@/content/materiais");
    const keys = ["aula-1-video-resumo", "aula-1-audio", "aula-1-infografico", "aula-1-mapa-mental"];
    expect(getAula("aula-1")?.materials.map((m) => m.linkKey)).toEqual(keys);
    for (const k of keys) {
      expect(getLink(k)).toMatch(/^\/__l5e\/assets-v1\//);
      expect(materiais.some((m) => m.linkKey === k && m.aula === "aula-1")).toBe(true);
    }
  });
});
