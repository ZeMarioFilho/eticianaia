import { describe, expect, it } from "vitest";
import { aulas, aulasDisponiveis } from "@/content/aulas";

describe("cronograma das aulas", () => {
  it("aplica o calendário informado pelo autor às seis aulas", () => {
    expect(aulas.map((a) => `${a.number} ${a.weekday} ${a.date} ${a.time}`)).toEqual([
      "1 Sexta 23/10 19h às 22h",
      "2 Quinta 29/10 19h às 22h",
      "3 Sexta 30/10 19h às 22h",
      "4 Sábado 31/10 08h às 12h",
      "5 Sábado 31/10 13h às 17h",
      "6 Quinta 05/11 19h às 22h",
    ]);
  });
  it("mantém as aulas 01 e 02 como estavam", () => {
    expect(aulas.slice(0, 2).map((a) => `${a.number} ${a.weekday} ${a.date} ${a.time}`)).toEqual([
      "1 Sexta 23/10 19h às 22h",
      "2 Quinta 29/10 19h às 22h",
    ]);
  });
  it("atribui a sexta 30/10 à Aula 03", () => {
    expect(aulas.find((a) => a.number === 3)).toMatchObject({ weekday: "Sexta", date: "30/10", time: "19h às 22h" });
  });
  it("atribui a manhã de 31/10 à Aula 04", () => {
    expect(aulas.find((a) => a.number === 4)).toMatchObject({ weekday: "Sábado", date: "31/10", time: "08h às 12h" });
  });
  it("atribui a tarde de 31/10 à Aula 05", () => {
    expect(aulas.find((a) => a.number === 5)).toMatchObject({ weekday: "Sábado", date: "31/10", time: "13h às 17h" });
  });
  it("atribui a noite de 05/11 à Aula 06", () => {
    expect(aulas.find((a) => a.number === 6)).toMatchObject({ weekday: "Quinta", date: "05/11", time: "19h às 22h" });
  });
  it("as seis aulas estão disponíveis após o envio dos materiais da Aula 06", () => {
    expect(aulas).toHaveLength(6);
    expect(aulasDisponiveis.map((a) => a.number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(aulas.filter((a) => a.status === "em-construcao")).toHaveLength(0);
  });
});
