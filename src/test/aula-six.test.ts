import { describe, expect, it } from "vitest";
import { getAula } from "@/content/aulas";
import { getLink } from "@/content/links";
import { filterMateriais, materiais } from "@/content/materiais";
import { mediaKind } from "@/components/portal/MaterialAction";

describe("materiais da Aula 06", () => {
  it("disponibiliza os cinco arquivos na aula e na biblioteca", () => {
    const aula = getAula("aula-6");
    expect(aula).toMatchObject({ chapter: 6, status: "disponivel", slidesKey: "aula-6-slides" });
    expect(aula?.materials.map((m) => m.linkKey)).toEqual([
      "aula-6-video-resumo", "aula-6-audio", "aula-6-infografico", "aula-6-mapa-mental",
    ]);
    const list = filterMateriais(materiais, { aula: "aula-6" });
    expect(list).toHaveLength(5);
    for (const material of list) {
      expect(getLink(material.linkKey)).toMatch(/^\/__l5e\/assets-v1\//);
    }
    expect(getLink(aula?.slidesKey)).toMatch(/aula-06-slides\.pdf$/);
  });
  it("mantém a reposição sem data e horário mesmo com materiais disponíveis", () => {
    expect(getAula("aula-6")).toMatchObject({ weekday: null, date: null, time: null });
  });
  it("preserva os tipos dos arquivos para reprodução e download", () => {
    expect(mediaKind(getLink("aula-6-audio") ?? "")).toBe("audio");
    expect(mediaKind(getLink("aula-6-video-resumo") ?? "")).toBe("video");
    expect(mediaKind(getLink("aula-6-infografico") ?? "")).toBe("image");
    expect(mediaKind(getLink("aula-6-mapa-mental") ?? "")).toBe("image");
  });
});