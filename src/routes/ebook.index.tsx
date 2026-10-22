import { createFileRoute, redirect } from "@tanstack/react-router";
import { ebookEntry } from "@/lib/ebook-navigation";

export const Route = createFileRoute("/ebook/")({
  beforeLoad: () => {
    throw redirect({ ...ebookEntry, statusCode: 301 });
  },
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
});
