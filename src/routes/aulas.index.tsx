import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { aulas } from "@/content/aulas";
import { PageHeader, SampleBadge } from "@/components/portal/MaterialAction";

export const Route = createFileRoute("/aulas/")({
  head: () => ({
    meta: [
      { title: "Aulas — Ética e Implicações Sociais da IA" },
      { name: "description", content: "Aulas da disciplina com resumos, conteúdos, slides e vídeos complementares." },
      { property: "og:title", content: "Aulas — Ética e Implicações Sociais da IA" },
      { property: "og:description", content: "Resumos, conteúdos, slides e vídeos complementares de cada aula." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AulasPage,
});

function AulasPage() {
  return (
    <>
      <PageHeader eyebrow="Disciplina" title="Aulas">Resumos, conteúdos, slides e vídeos complementares de cada encontro.</PageHeader>
      <div className="mx-auto w-full max-w-6xl px-5 py-12">
        {aulas.length === 0 ? <p>Nenhuma aula cadastrada ainda.</p> : (
          <ul className="divide-y border-y">
            {aulas.map((a) => (
              <li key={a.slug}>
                <Link to="/aulas/$aula" params={{ aula: a.slug }} className="group grid gap-4 py-8 md:grid-cols-[6rem_1fr_auto]">
                  <span className="font-display text-5xl text-lavender">{String(a.number).padStart(2, "0")}</span>
                  <span>
                    <span className="flex flex-wrap items-center gap-3">
                      <span className="text-2xl font-display group-hover:text-primary">{a.title}</span>
                      {a.isSample && <SampleBadge />}
                    </span>
                    <span className="mt-2 block text-muted-foreground">{a.description}</span>
                    <span className="mt-3 flex flex-wrap gap-2">
                      {a.topics.map((t) => <span key={t} className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">{t}</span>)}
                    </span>
                  </span>
                  <ArrowRight className="hidden size-6 self-center text-muted-foreground group-hover:text-primary md:block" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-8 text-sm text-muted-foreground">As próximas aulas serão publicadas aqui ao longo da disciplina.</p>
      </div>
    </>
  );
}
