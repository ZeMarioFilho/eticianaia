import { describe, expect, it } from "vitest";
import { getAula } from "@/content/aulas";
import { getLink } from "@/content/links";
import { filterMateriais, materiais } from "@/content/materiais";
import { mediaKind } from "@/components/portal/MaterialAction";

describe("materiais da Aula 04", () => {
  it("disponibiliza a aula e seus cinco arquivos nas duas áreas", () => {
    const aula = getAula("aula-4");
    expect(aula?.chapter).toBe(4);
    expect(aula?.status).toBe("disponivel");
    expect(aula?.slidesKey).toBe("aula-4-slides");
    expect(aula?.materials.map((m) => m.linkKey)).toEqual([
      "aula-4-video-resumo", "aula-4-audio", "aula-4-infografico", "aula-4-mapa-mental",
    ]);
    const list = filterMateriais(materiais, { aula: "aula-4" });
    expect(list).toHaveLength(5);
    for (const material of list) {
      expect(getLink(material.linkKey)).toMatch(/^\/__l5e\/assets-v1\//);
    }
    expect(getLink(aula?.slidesKey)).toMatch(/aula-04-slides\.pdf$/);
  });
  it("mantém áudio e vídeo como mídia e imagens como download", () => {
    expect(mediaKind(getLink("aula-4-audio") ?? "")).toBe("audio");
    expect(mediaKind(getLink("aula-4-video-resumo") ?? "")).toBe("video");
    expect(mediaKind(getLink("aula-4-infografico") ?? "")).toBe("image");
    expect(mediaKind(getLink("aula-4-mapa-mental") ?? "")).toBe("image");
  });
});
