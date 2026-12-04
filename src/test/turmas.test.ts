import { describe, expect, it } from "vitest";
import { aulasDaTurma, turmaVigente } from "@/content/turmas";

const fmt = (code: string) => aulasDaTurma(code).map((a) => `${a.number} ${a.weekday} ${a.date} ${a.time}`);

describe("cronograma por turma", () => {
  it("a turma vigente é a REMEARP444003", () => {
    expect(turmaVigente.code).toBe("REMEARP444003");
  });
  it("REMEARP444003 tem apenas as 4 aulas informadas", () => {
    expect(fmt("REMEARP444003")).toEqual([
      "1 Sexta 02/04/2027 19h às 22h",
      "2 Sábado 03/04/2027 08h às 12h30",
      "3 Sexta 16/04/2027 19h às 22h",
      "4 Sábado 17/04/2027 08h às 12h30",
    ]);
  });
  it("REMEARP444002 mantém as 6 aulas de 2026", () => {
    expect(fmt("REMEARP444002")).toEqual([
      "1 Sexta 23/10 19h às 22h",
      "2 Quinta 29/10 19h às 22h",
      "3 Sexta 30/10 19h às 22h",
      "4 Sábado 31/10 08h às 12h",
      "5 Sábado 31/10 13h às 17h",
      "6 Quinta 05/11 19h às 22h",
    ]);
  });
});
