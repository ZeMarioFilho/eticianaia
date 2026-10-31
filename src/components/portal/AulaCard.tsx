import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import type { Aula } from "@/content/aulas";
import { cn } from "@/lib/utils";

export function AulaCards({ aulas }: { aulas: Aula[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {aulas.map((a) => <li key={a.slug} className="flex"><AulaCard aula={a} /></li>)}
    </ul>
  );
}

function AulaCard({ aula: a }: { aula: Aula }) {
  const ready = a.status === "disponivel";
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className={cn("font-display text-5xl leading-none", ready ? "text-primary" : "text-lavender")}>{String(a.number).padStart(2, "0")}</span>
        <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", ready ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground")}>
          {ready ? "Disponível" : "Em construção"}
        </span>
      </div>
      <h3 className={cn("mt-5 text-xl leading-snug", ready && "group-hover:text-primary")}>{a.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">Capítulo {a.chapter} do e-book</p>
      <div className="mt-5 space-y-1.5 text-sm text-muted-foreground">
        <p className="flex items-center gap-2"><CalendarDays className="size-4" aria-hidden />{a.date ? `${a.weekday}, ${a.date}` : "Data a definir com a turma"}</p>
        {a.time && <p className="flex items-center gap-2"><Clock className="size-4" aria-hidden />{a.time}</p>}
      </div>
      {ready && (
        <span className="mt-auto flex items-center gap-1 pt-6 text-sm font-semibold text-primary">
          Acessar aula <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      )}
    </>
  );
  const cls = "group flex w-full flex-col rounded-xl border bg-card p-6 text-card-foreground";
  return ready ? (
    <Link to="/aulas/$aula" params={{ aula: a.slug }} className={cn(cls, "shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md")}>{body}</Link>
  ) : (
    <div className={cn(cls, "border-dashed bg-muted/40")} aria-label={`Aula ${a.number}, em construção`}>{body}</div>
  );
}
