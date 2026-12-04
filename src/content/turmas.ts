import { aulas, type Aula } from "./aulas";

export type Sessao = { aula: number; weekday: string; date: string; time: string };
export type Turma = { code: string; year: number; label: string; concluded: boolean; sessoes: Sessao[] };

// Cronograma por turma; os conteúdos das aulas são comuns a todas as turmas.
export const turmas: Turma[] = [
  {
    code: "REMEARP444003", year: 2027, label: "Turma REMEARP444003 (2027)", concluded: false,
    sessoes: [
      { aula: 1, weekday: "Sexta", date: "02/04/2027", time: "19h às 22h" },
      { aula: 2, weekday: "Sábado", date: "03/04/2027", time: "08h às 12h30" },
      { aula: 3, weekday: "Sexta", date: "16/04/2027", time: "19h às 22h" },
      { aula: 4, weekday: "Sábado", date: "17/04/2027", time: "08h às 12h30" },
    ],
  },
  {
    code: "REMEARP444002", year: 2026, label: "Turma REMEARP444002 (2026)", concluded: true,
    sessoes: aulas.map((a) => ({ aula: a.number, weekday: a.weekday ?? "", date: a.date ?? "", time: a.time ?? "" })),
  },
];

export const turmaVigente: Turma = turmas[0]!;

/** Aulas da turma com a data/horário daquela turma; só entram aulas do cronograma da turma. */
export function aulasDaTurma(code: string): Aula[] {
  const t = turmas.find((x) => x.code === code);
  if (!t) return [];
  return t.sessoes.flatMap((s) => {
    const a = aulas.find((x) => x.number === s.aula);
    return a ? [{ ...a, weekday: s.weekday || null, date: s.date || null, time: s.time || null }] : [];
  });
}
