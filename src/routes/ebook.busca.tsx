import { createFileRoute, Link } from "@tanstack/react-router";
import { normalize, searchEbook } from "@/content/search";

export const Route = createFileRoute("/ebook/busca")({
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s["q"] === "string" ? s["q"] : "" }),
  head: () => ({
    meta: [
      { title: "Busca no e-book — Ética e Implicações Sociais da IA" },
      { name: "description", content: "Resultados da busca no texto do e-book." },
      { property: "og:title", content: "Busca no e-book" },
      { property: "og:description", content: "Resultados da busca no texto do e-book." },
      { name: "robots", content: "noindex" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});

function Highlight({ text, q }: { text: string; q: string }) {
  const n = normalize(text);
  const nq = normalize(q.trim());
  const i = nq ? n.indexOf(nq) : -1;
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<mark>{text.slice(i, i + nq.length)}</mark>{text.slice(i + nq.length)}</>;
}

function SearchPage() {
  const { q } = Route.useSearch();
  const hits = searchEbook(q);
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 md:px-12">
      <h1 className="text-3xl">Busca no e-book</h1>
      {q.trim().length < 2 ? (
        <p className="mt-4 text-muted-foreground">Digite ao menos 2 caracteres no campo de busca.</p>
      ) : (
        <>
          <p className="mt-2 text-muted-foreground">{hits.length} resultado(s) para “{q}”</p>
          {hits.length === 0 && <p className="mt-6">Nenhum trecho encontrado. Tente outro termo.</p>}
          <ol className="mt-6 space-y-4">
            {hits.map((h, i) => (
              <li key={i} className="rounded-md border p-4">
                {h.sectionSlug ? (
                  <Link to="/ebook/$capitulo/$secao" params={{ capitulo: h.chapterSlug, secao: h.sectionSlug }} hash={h.anchor ?? ""} className="font-semibold text-primary hover:underline">{h.title}</Link>
                ) : (
                  <Link to="/ebook/$capitulo" params={{ capitulo: h.chapterSlug }} className="font-semibold text-primary hover:underline">{h.title}</Link>
                )}
                <p className="text-xs text-muted-foreground">{h.chapterTitle}</p>
                <p className="mt-2 text-sm"><Highlight text={h.snippet} q={q} /></p>
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
}
