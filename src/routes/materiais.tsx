import { createFileRoute, Link } from "@tanstack/react-router";
import { aulas } from "@/content/aulas";
import { categorias, filterMateriais, materiais } from "@/content/materiais";
import { getLink } from "@/content/links";
import { MaterialAction, PageHeader } from "@/components/portal/MaterialAction";

export const Route = createFileRoute("/materiais")({
  validateSearch: (s: Record<string, unknown>): { categoria?: string | undefined; aula?: string | undefined } => ({
    ...(typeof s["categoria"] === "string" ? { categoria: s["categoria"] } : {}),
    ...(typeof s["aula"] === "string" ? { aula: s["aula"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Materiais — Ética e Implicações Sociais da IA" },
      { name: "description", content: "E-book, slides, estudos de caso, leituras, atividades e vídeos da disciplina." },
      { property: "og:title", content: "Biblioteca de materiais" },
      { property: "og:description", content: "Consulte e baixe os materiais da disciplina." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MateriaisPage,
});

function Chip({ active, children, search }: { active: boolean; children: React.ReactNode; search: (p: { categoria?: string | undefined; aula?: string | undefined }) => { categoria?: string | undefined; aula?: string | undefined } }) {
  return (
    <Link
      to="/materiais"
      search={search}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1 text-sm ${active ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary"}`}
    >
      {children}
    </Link>
  );
}

function MateriaisPage() {
  const { categoria, aula } = Route.useSearch();
  const list = filterMateriais(materiais.filter((m) => getLink(m.linkKey)), { categoria, aula });
  return (
    <>
      <PageHeader eyebrow="Biblioteca" title="Materiais">E-book, slides, estudos de caso, leituras, atividades e vídeos.</PageHeader>
      <div className="mx-auto w-full max-w-6xl px-5 py-10">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-20 text-sm font-semibold">Categoria</span>
            <Chip active={!categoria} search={(p) => ({ ...p, categoria: undefined })}>Todas</Chip>
            {categorias.map((c) => <Chip key={c} active={categoria === c} search={(p) => ({ ...p, categoria: c })}>{c}</Chip>)}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-20 text-sm font-semibold">Aula</span>
            <Chip active={!aula} search={(p) => ({ ...p, aula: undefined })}>Todas</Chip>
            {aulas.map((a) => <Chip key={a.slug} active={aula === a.slug} search={(p) => ({ ...p, aula: a.slug })}>Aula {a.number}</Chip>)}
          </div>
        </div>

        {list.length === 0 ? (
          <div className="mt-10 rounded-md border border-dashed p-10 text-center text-muted-foreground">
            Nenhum material encontrado com esses filtros.{" "}
            <Link to="/materiais" search={{}} className="font-semibold text-primary hover:underline">Limpar filtros</Link>
          </div>
        ) : (
          <ul className="mt-10 divide-y border-y">
            {list.map((m) => (
              <li key={m.id} className="grid gap-3 py-6 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">{m.category}{m.related && <span className="text-muted-foreground"> · {m.related}</span>}</p>
                  <p className="mt-1 text-lg font-semibold">{m.title}</p>
                  <p className="text-muted-foreground">{m.description}</p>
                </div>
                <MaterialAction linkKey={m.linkKey} external={m.external} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
