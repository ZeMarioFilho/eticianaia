import { createFileRoute } from "@tanstack/react-router";
import { aulas } from "@/content/aulas";
import { AulaCards } from "@/components/portal/AulaCard";
import { PageHeader } from "@/components/portal/MaterialAction";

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
          <AulaCards aulas={aulas} />
        )}
        <p className="mt-8 text-sm text-muted-foreground">As aulas em construção serão liberadas aqui ao longo da disciplina.</p>
      </div>
    </>
  );
}
