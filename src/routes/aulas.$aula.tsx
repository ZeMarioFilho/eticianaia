import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { aulasDisponiveis as aulas, getAula } from "@/content/aulas";
import { MaterialAction, SampleBadge } from "@/components/portal/MaterialAction";

export const Route = createFileRoute("/aulas/$aula")({
  loader: ({ params }) => {
    const a = getAula(params.aula);
    if (!a) throw notFound();
    return { title: a.title, description: a.description };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Aula"} — Ética e Implicações Sociais da IA` },
      { name: "description", content: loaderData?.description ?? "Aula da disciplina." },
      { property: "og:title", content: loaderData?.title ?? "Aula" },
      { property: "og:description", content: loaderData?.description ?? "Aula da disciplina." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  notFoundComponent: () => <p className="mx-auto max-w-6xl px-5 py-16">Aula não encontrada.</p>,
  component: AulaPage,
});

function AulaPage() {
  const a = getAula(Route.useParams().aula);
  if (!a) return <p>Aula não encontrada.</p>;
  const idx = aulas.indexOf(a);
  const prev = aulas[idx - 1];
  const next = aulas[idx + 1];
  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-12">
      <Link to="/aulas" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"><ArrowLeft className="size-4" /> Todas as aulas</Link>
      <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">Aula {a.number}</p>
      <h1 className="mt-2 text-4xl md:text-5xl">{a.title}</h1>
      {a.isSample && <div className="mt-3"><SampleBadge /></div>}
      <p className="mt-4 text-lg text-muted-foreground">{a.description}</p>

      <nav aria-label="Seções da aula" className="mt-8 flex flex-wrap gap-2 text-sm">
        {[["conteudos", "Conteúdos"], ["slides", "Slides"], ...(a.materials.length ? [["materiais", "Materiais da aula"]] : []), ...(a.caseStudies.length ? [["casos", "Estudos de caso"]] : []), ...(a.extras.length ? [["complementares", "Complementares"]] : [])].map(([id, l]) => (
          <a key={id} href={`#${id}`} className="rounded-full border px-3 py-1 hover:border-primary hover:text-primary">{l}</a>
        ))}
      </nav>

      <section id="conteudos" className="mt-12 scroll-mt-24">
        <h2 className="text-2xl">Conteúdos abordados</h2>
        <ul className="mt-4 list-disc space-y-1 pl-6">{a.topics.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
      <section id="slides" className="mt-12 scroll-mt-24">
        <h2 className="text-2xl">Slides</h2>
        <div className="mt-4"><MaterialAction linkKey={a.slidesKey} label="Ver / baixar slides" /></div>
      </section>
      {a.materials.length > 0 && <section id="materiais" className="mt-12 scroll-mt-24">
        <h2 className="text-2xl">Materiais da aula</h2>
        <ResourceList items={a.materials} external />
      </section>}
      {a.caseStudies.length > 0 && <section id="casos" className="mt-12 scroll-mt-24">
        <h2 className="text-2xl">Estudos de caso</h2>
        <ResourceList items={a.caseStudies} />
      </section>}
      {a.extras.length > 0 && <section id="complementares" className="mt-12 scroll-mt-24">
        <h2 className="text-2xl">Vídeos e materiais complementares</h2>
        <ResourceList items={a.extras} external />
      </section>}

      <nav className="mt-16 flex justify-between border-t pt-6 text-sm font-semibold">
        {prev ? <Link to="/aulas/$aula" params={{ aula: prev.slug }} className="text-primary">← {prev.title}</Link> : <span />}
        {next && <Link to="/aulas/$aula" params={{ aula: next.slug }} className="text-primary">{next.title} →</Link>}
      </nav>
    </div>
  );
}

function ResourceList({ items, external }: { items: { title: string; description?: string; linkKey: string }[]; external?: boolean | undefined }) {
  if (items.length === 0) return <p className="mt-4 text-muted-foreground">Nenhum item cadastrado.</p>;
  return (
    <ul className="mt-4 divide-y border-y">
      {items.map((r) => (
        <li key={r.title} className="flex flex-wrap items-center justify-between gap-3 py-4">
          <div><p className="font-semibold">{r.title}</p>{r.description && <p className="text-sm text-muted-foreground">{r.description}</p>}</div>
          <MaterialAction linkKey={r.linkKey} external={external} />
        </li>
      ))}
    </ul>
  );
}
