import { describe, it, expect } from "vitest";
import { planoDeEnsino } from "@/content/plano-de-ensino";
import { materiais } from "@/content/materiais";
import { getLink } from "@/content/links";
describe("plano de ensino", () => {
  it("tem 7 tópicos e 3 obras básicas", () => {
    expect(planoDeEnsino.conteudo).toHaveLength(7);
    expect(planoDeEnsino.bibliografiaBasica).toHaveLength(3);
  });
  it("é material de todas as aulas, com PDF", () => {
    const m = materiais.find((x) => x.id === "plano-de-ensino")!;
    expect(m.aula).toBeUndefined();
    expect(getLink(m.linkKey)).toBeTruthy();
  });
});
