import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { chapters, readingStart } from "@/content/ebook";

export const Route = createFileRoute("/ebook/")({
  head: () => ({
    meta: [
      { title: "Sumário do e-book — Ética e Implicações Sociais da IA" },
      { name: "description", content: "Abertura e capítulos do e-book Ética e Implicações Sociais da IA." },
      { property: "og:title", content: "Sumário do e-book — Ética e Implicações Sociais da IA" },
      { property: "og:description", content: "Abertura e capítulos do e-book Ética e Implicações Sociais da IA." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EbookHome,
});

function EbookHome() {
  const first = readingStart;
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 md:px-12">
      <h1 className="text-4xl md:text-5xl">E-book</h1>
      <p className="mt-3 text-lg text-muted-foreground">Ética e Implicações Sociais da Inteligência Artificial</p>
      {first && (
        <Link to="/ebook/$capitulo/$secao" params={{ capitulo: first.chapter.slug, secao: first.section.slug }} className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 font-semibold text-primary-foreground hover:bg-primary/90">
          Começar a leitura <ArrowRight className="size-4" />
        </Link>
      )}
      <h2 className="mt-12 text-2xl">Sumário</h2>
      <ol className="mt-4 divide-y border-y">
        {chapters.map((c) => (
          <li key={c.slug}>
            <Link to="/ebook/$capitulo" params={{ capitulo: c.slug }} className="block py-4 hover:text-primary">
              <span className="font-semibold">{c.title}</span>
              <span className="block text-sm text-muted-foreground">{c.sections.length} páginas</span>
            </Link>
          </li>
        ))}
      </ol>
    </article>
  );
}
