import { describe, expect, it } from "vitest";
import { getAula } from "@/content/aulas";
import { getLink } from "@/content/links";
import { filterMateriais, materiais } from "@/content/materiais";
import { mediaKind } from "@/components/portal/MaterialAction";

describe("materiais da Aula 05", () => {
  it("disponibiliza a aula e seus cinco arquivos nas duas áreas", () => {
    const aula = getAula("aula-5");
    expect(aula?.chapter).toBe(5);
    expect(aula?.status).toBe("disponivel");
    expect(aula?.slidesKey).toBe("aula-5-slides");
    expect(aula?.materials.map((m) => m.linkKey)).toEqual([
      "aula-5-video-resumo", "aula-5-audio", "aula-5-infografico", "aula-5-mapa-mental",
    ]);
    const list = filterMateriais(materiais, { aula: "aula-5" });
    expect(list).toHaveLength(5);
    for (const material of list) {
      expect(getLink(material.linkKey)).toMatch(/^\/__l5e\/assets-v1\//);
    }
    expect(getLink(aula?.slidesKey)).toMatch(/aula-05-slides\.pdf$/);
  });
  it("mantém áudio e vídeo como mídia e imagens como download", () => {
    expect(mediaKind(getLink("aula-5-audio") ?? "")).toBe("audio");
    expect(mediaKind(getLink("aula-5-video-resumo") ?? "")).toBe("video");
    expect(mediaKind(getLink("aula-5-infografico") ?? "")).toBe("image");
    expect(mediaKind(getLink("aula-5-mapa-mental") ?? "")).toBe("image");
  });
});
