import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Library } from "lucide-react";
import { Button } from "@/components/ui/button";
import { aulas } from "@/content/aulas";
import { AulaCards } from "@/components/portal/AulaCard";
import { recentes } from "@/content/materiais";
import { MaterialAction } from "@/components/portal/MaterialAction";
import { planoDeEnsino as plano } from "@/content/plano-de-ensino";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ética e Implicações Sociais da IA — Portal da Disciplina" },
      { name: "description", content: "E-book, aulas, materiais e referências da disciplina Ética e Implicações Sociais da Inteligência Artificial." },
      { property: "og:title", content: "Ética e Implicações Sociais da IA — Portal da Disciplina" },
      { property: "og:description", content: "Compreender a inteligência artificial é também compreender a sociedade que ela transforma." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero text-navy-foreground">
        <div className="neural-lines absolute inset-0 opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-lavender">Disciplina de pós-graduação</p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-[1.05] md:text-7xl">Ética e Implicações Sociais da IA</h1>
          <p className="mt-6 max-w-xl text-xl text-navy-foreground/85">
            Compreender a inteligência artificial é também compreender a sociedade que ela transforma.
          </p>
          <p className="mt-6 flex items-center gap-3 text-sm font-medium tracking-wide text-navy-foreground/80">
            <span className="h-px w-8 bg-lavender" aria-hidden />
            Material elaborado pelo Prof. José Mário Souza
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-lavender text-navy hover:bg-lavender/90">
              <Link to="/ebook"><BookOpen /> Ler o e-book</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-navy-foreground/40 bg-transparent text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground">
              <Link to="/materiais"><Library /> Explorar materiais</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl">Aulas</h2>
          <Link to="/aulas" className="text-sm font-semibold text-primary hover:underline">Ver todas</Link>
        </div>
        <div className="mt-6"><AulaCards aulas={aulas} /></div>
      </section>

      <section className="bg-muted/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-16">
          <h2 className="text-3xl">Materiais recentes</h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {recentes().map((m) => (
              <li key={m.id} className="flex flex-col gap-3 border-l-2 border-primary pl-4">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">{m.category}</span>
                <span className="font-semibold">{m.title}</span>
                <span className="text-sm text-muted-foreground">{m.description}</span>
                <div className="mt-auto"><MaterialAction linkKey={m.linkKey} external={m.external} /></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-20">
        <h2 className="text-3xl">Sobre a disciplina</h2>
        <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-primary">{plano.curso} · {plano.cargaHoraria}</p>
        <h3 className="mt-6 text-xl">Ementa</h3>
        <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{plano.ementa}</p>
        <h3 className="mt-6 text-xl">Conteúdo programático</h3>
        <ul className="mt-2 list-disc space-y-1 pl-6 text-muted-foreground">{plano.conteudo.map((c) => <li key={c}>{c}</li>)}</ul>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild><Link to="/plano-de-ensino">Ver plano de ensino completo</Link></Button>
          <MaterialAction linkKey={plano.linkKey} label="Baixar plano de ensino (PDF)" />
        </div>
      </section>
    </>
  );
}
