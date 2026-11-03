import { describe, expect, it } from "vitest";
import { aulas, aulasDisponiveis } from "@/content/aulas";

describe("cronograma das aulas", () => {
  it("preserva os horários das aulas 01 e 02", () => {
    expect(aulas.slice(0, 2).map((a) => `${a.number} ${a.weekday} ${a.date} ${a.time}`)).toEqual([
      "1 Sexta 23/10 19h às 22h",
      "2 Quinta 29/10 19h às 22h",
    ]);
  });
  it("transfere a manhã de 31/10 para a Aula 03", () => {
    expect(aulas.find((a) => a.number === 3)).toMatchObject({ weekday: "Sábado", date: "31/10", time: "08h às 12h" });
  });
  it("transfere a tarde de 31/10 para a Aula 04", () => {
    expect(aulas.find((a) => a.number === 4)).toMatchObject({ weekday: "Sábado", date: "31/10", time: "13h às 17h" });
  });
  it("transfere a noite de 05/11 para a Aula 05", () => {
    expect(aulas.find((a) => a.number === 5)).toMatchObject({ weekday: "Quinta", date: "05/11", time: "19h às 22h" });
  });
  it("deixa a Aula 06 sem data e horário até a definição com a turma", () => {
    expect(aulas.find((a) => a.number === 6)).toMatchObject({ weekday: null, date: null, time: null });
  });
  it("as Aulas 01 a 04 estão disponíveis e a 05 e 06 em construção", () => {
    expect(aulas).toHaveLength(6);
    expect(aulasDisponiveis.map((a) => a.number)).toEqual([1, 2, 3, 4]);
    expect(aulas.filter((a) => a.status === "em-construcao").map((a) => a.number)).toEqual([5, 6]);
  });
});
