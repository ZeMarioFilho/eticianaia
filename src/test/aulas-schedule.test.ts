import { describe, expect, it } from "vitest";
import { aulas, aulasDisponiveis, getAula } from "@/content/aulas";

describe("cronograma das aulas", () => {
  it("tem 6 aulas com datas e horários informados", () => {
    expect(aulas.map((a) => `${a.number} ${a.weekday} ${a.date} ${a.time}`)).toEqual([
      "1 Sexta 23/10 19h às 22h",
      "2 Quinta 29/10 19h às 22h",
      "3 Sexta 30/10 19h às 22h",
      "4 Sábado 31/10 08h às 12h",
      "5 Sábado 31/10 13h às 17h",
      "6 Quinta 05/11 19h às 22h",
    ]);
  });
  it("as Aulas 01 e 02 estão disponíveis e a 03 a 06 em construção", () => {
    expect(aulasDisponiveis.map((a) => a.number)).toEqual([1, 2]);
    expect(aulas.filter((a) => a.status === "em-construcao").map((a) => a.number)).toEqual([3, 4, 5, 6]);
  });
});
