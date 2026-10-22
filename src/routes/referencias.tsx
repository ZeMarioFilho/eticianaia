import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { referencias } from "@/content/referencias";
import { PageHeader } from "@/components/portal/MaterialAction";

export const Route = createFileRoute("/referencias")({
  head: () => ({
    meta: [
      { title: "Referências — Ética e Implicações Sociais da IA" },
      { name: "description", content: "Referências bibliográficas e materiais complementares da disciplina." },
      { property: "og:title", content: "Referências bibliográficas" },
      { property: "og:description", content: "Bibliografia e leituras complementares da disciplina." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReferenciasPage,
});

function ReferenciasPage() {
  return (
    <>
      <PageHeader eyebrow="Bibliografia" title="Referências">Referências bibliográficas e materiais complementares.</PageHeader>
      <div className="mx-auto w-full max-w-4xl px-5 py-12">
        {referencias.length === 0 ? (
          <div className="rounded-md border border-dashed p-10 text-center text-muted-foreground">
            As referências ainda não foram cadastradas. Elas aparecerão aqui assim que forem fornecidas.
          </div>
        ) : (
          <ol className="space-y-6">
            {referencias.map((r) => (
              <li key={r.title} className="border-l-2 border-lavender pl-4">
                <p className="font-semibold">{r.title}</p>
                <p className="text-sm text-muted-foreground">{r.author}{r.year && `, ${r.year}`}</p>
                {r.description && <p className="mt-1">{r.description}</p>}
                {r.url && <a href={r.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm text-primary hover:underline">Acessar <ExternalLink className="size-3" /></a>}
              </li>
            ))}
          </ol>
        )}
      </div>
    </>
  );
}
