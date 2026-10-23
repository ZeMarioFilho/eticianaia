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