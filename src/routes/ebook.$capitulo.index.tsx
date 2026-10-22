import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getChapter } from "@/content/ebook";
import { Markdown } from "@/components/portal/Markdown";
import { SampleBadge } from "@/components/portal/MaterialAction";

export const Route = createFileRoute("/ebook/$capitulo/")({
  loader: ({ params }) => {
    const chapter = getChapter(params.capitulo);
    if (!chapter) throw notFound();
    return { title: chapter.title };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Capítulo"} — E-book` },
      { name: "description", content: `${loaderData?.title ?? "Capítulo"} do e-book da disciplina.` },
      { property: "og:title", content: `${loaderData?.title ?? "Capítulo"} — E-book` },
      { property: "og:description", content: "Capítulo do e-book Ética e Implicações Sociais da IA." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  notFoundComponent: () => <p className="px-12 py-16">Capítulo não encontrado.</p>,
  component: ChapterPage,
});

function ChapterPage() {
  const { capitulo } = Route.useParams();
  const c = getChapter(capitulo);
  if (!c) return null;
  return (
    <article className="reading mx-auto max-w-3xl px-5 py-10 md:px-12">
      {c.isSample && <div className="mb-4"><SampleBadge>Capítulo de exemplo — conteúdo original ainda não integrado</SampleBadge></div>}
      {!c.isFront && <p className="text-sm font-semibold uppercase tracking-widest text-primary">Capítulo {c.number}</p>}
      <h1 className="mt-2 text-4xl leading-tight">{c.title}</h1>
      {c.intro && <Markdown>{c.intro}</Markdown>}
      <h2>Seções</h2>
      <ol className="mt-4 space-y-2">
        {c.sections.map((s) => (
          <li key={s.slug}>
            <Link to="/ebook/$capitulo/$secao" params={{ capitulo: c.slug, secao: s.slug }} className="text-primary underline-offset-4 hover:underline">{s.title}</Link>
          </li>
        ))}
      </ol>
    </article>
  );
}
