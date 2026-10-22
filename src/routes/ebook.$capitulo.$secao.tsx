import { createFileRoute, Link, notFound, redirect, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { findAnchor, getChapter, getNeighbors, getRedirect, getSection } from "@/content/ebook";
import { Markdown } from "@/components/portal/Markdown";
import { SampleBadge } from "@/components/portal/MaterialAction";
import { TitlePage } from "@/components/portal/TitlePage";

export const Route = createFileRoute("/ebook/$capitulo/$secao")({
  loader: ({ params }) => {
    const s = getSection(params.capitulo, params.secao);
    if (!s) {
      const to = getRedirect(params.capitulo, params.secao);
      if (to) throw redirect({ to: "/ebook/$capitulo/$secao", params: { capitulo: params.capitulo, secao: to }, statusCode: 301 });
      throw notFound();
    }
    return { title: s.title };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Seção"} — E-book` },
      { name: "description", content: `${loaderData?.title ?? "Seção"} do e-book Ética e Implicações Sociais da IA.` },
      { property: "og:title", content: `${loaderData?.title ?? "Seção"} — E-book` },
      { property: "og:description", content: "Seção do e-book da disciplina." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  notFoundComponent: () => <p className="px-12 py-16">Seção não encontrada.</p>,
  component: SectionPage,
});

function SectionPage() {
  const { capitulo, secao } = Route.useParams();
  const c = getChapter(capitulo);
  const s = getSection(capitulo, secao);
  const { prev, next } = getNeighbors(capitulo, secao);
  const navigate = useNavigate();
  // Links antigos com âncora (#...) que agora estão em outra página do capítulo.
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (!hash || document.getElementById(hash)) return;
    const target = findAnchor(capitulo, hash);
    if (target && target.secao !== secao) {
      navigate({ to: "/ebook/$capitulo/$secao", params: { capitulo, secao: target.secao }, hash: target.hash ?? "", replace: true });
    }
  }, [capitulo, secao, navigate]);
  if (!c || !s) return null;
  const isTitlePage = c.isFront && s.slug === "folha-de-rosto";
  return (
    <article className={isTitlePage ? "title-page" : "mx-auto max-w-3xl px-5 py-10 md:px-12"}>
      {c.isSample && <div className="mb-4"><SampleBadge>Capítulo de exemplo — conteúdo original ainda não integrado</SampleBadge></div>}
      {!isTitlePage && <Link to="/ebook/$capitulo" params={{ capitulo: c.slug }} className="text-sm font-semibold uppercase tracking-widest text-primary hover:underline">
        {c.title}
      </Link>}
      {s.group && <p className="mt-1 text-sm text-muted-foreground">{s.group}</p>}
      {isTitlePage ? <TitlePage section={s} /> : <div className={s.centered ? "reading text-center" : "reading"}>
        <h1 className="mt-2 text-4xl leading-tight">{s.title}</h1>
        {s.markdown && <Markdown>{s.markdown}</Markdown>}
        {s.subsections.map((sub) => (
          <section key={sub.id} id={sub.id} className="scroll-mt-24">
            {sub.major ? <h2 className="!mt-16 border-t pt-10 !text-4xl leading-tight">{sub.title}</h2> : <h2>{sub.title}</h2>}
            {sub.markdown && <Markdown>{sub.markdown}</Markdown>}
          </section>
        ))}
      </div>}
      <nav aria-label="Navegação entre tópicos" className={isTitlePage ? "title-page-navigation grid gap-4 border-t pt-6 sm:grid-cols-2" : "mt-16 grid gap-4 border-t pt-6 sm:grid-cols-2"}>
        {prev ? (
          <Link to="/ebook/$capitulo/$secao" params={{ capitulo: prev.chapter.slug, secao: prev.section.slug }} className="group rounded-md border p-4 hover:border-primary">
            <span className="flex items-center gap-1 text-xs text-muted-foreground"><ArrowLeft className="size-3" /> Anterior</span>
            <span className="font-semibold group-hover:text-primary">{prev.section.title}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link to="/ebook/$capitulo/$secao" params={{ capitulo: next.chapter.slug, secao: next.section.slug }} className="group rounded-md border p-4 text-right hover:border-primary">
            <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">Próximo <ArrowRight className="size-3" /></span>
            <span className="font-semibold group-hover:text-primary">{next.section.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
