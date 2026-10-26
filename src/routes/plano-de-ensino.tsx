import { createFileRoute } from "@tanstack/react-router";
import { planoDeEnsino as p } from "@/content/plano-de-ensino";
import { MaterialAction, PageHeader } from "@/components/portal/MaterialAction";

export const Route = createFileRoute("/plano-de-ensino")({
  head: () => ({
    meta: [
      { title: "Plano de Ensino — Ética e Implicações Sociais da IA" },
      { name: "description", content: "Ementa, conteúdo programático e bibliografia básica da disciplina Ética e Implicações Sociais da IA." },
      { property: "og:title", content: "Plano de Ensino — Ética e Implicações Sociais da IA" },
      { property: "og:description", content: "Ementa, conteúdo programático e bibliografia básica da disciplina." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlanoPage,
});

function PlanoPage() {
  return (
    <>
      <PageHeader eyebrow="Plano de Ensino" title={p.disciplina}>
        {p.curso} · Carga horária: {p.cargaHoraria}
      </PageHeader>
      <div className="mx-auto w-full max-w-3xl space-y-10 px-5 py-12">
        <MaterialAction linkKey={p.linkKey} label="Baixar plano de ensino (PDF)" />
        <section>
          <h2 className="text-2xl">Ementa</h2>
          <p className="mt-3 text-lg leading-relaxed">{p.ementa}</p>
        </section>
        <section>
          <h2 className="text-2xl">Conteúdo programático</h2>
          <ul className="mt-3 list-disc space-y-1 pl-6">{p.conteudo.map((c) => <li key={c}>{c}</li>)}</ul>
        </section>
        <section>
          <h2 className="text-2xl">Bibliografia básica</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-6">{p.bibliografiaBasica.map((b) => <li key={b}>{b}</li>)}</ol>
        </section>
      </div>
    </>
  );
}
