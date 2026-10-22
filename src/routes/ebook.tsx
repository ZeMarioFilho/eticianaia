import { createFileRoute, Link, Outlet, useNavigate, useParams } from "@tanstack/react-router";
import { ChevronDown, Download, ListTree, Search, X } from "lucide-react";
import { useState } from "react";
import { chapters, EBOOK_PDF_KEY } from "@/content/ebook";
import { MaterialAction } from "@/components/portal/MaterialAction";
import { Button } from "@/components/ui/button";
import { initialClosedChapters } from "@/lib/ebook-navigation";

export const Route = createFileRoute("/ebook")({
  head: () => ({
    meta: [
      { title: "E-book — Ética e Implicações Sociais da IA" },
      { name: "description", content: "Leia o e-book da disciplina diretamente no navegador, com sumário e busca." },
      { property: "og:title", content: "E-book — Ética e Implicações Sociais da IA" },
      { property: "og:description", content: "Leitor web do e-book com sumário navegável e busca no texto." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EbookLayout,
});

function SearchBox({ onDone }: { onDone?: () => void }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        navigate({ to: "/ebook/busca", search: { q } });
        onDone?.();
      }}
      className="relative"
    >
      <label htmlFor="ebook-search" className="sr-only">Buscar no e-book</label>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <input
        id="ebook-search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar no texto…"
        className="w-full rounded-md border bg-card py-2 pl-9 pr-3 text-sm"
      />
    </form>
  );
}

function Toc({ onNavigate }: { onNavigate?: () => void }) {
  const params = useParams({ strict: false }) as { capitulo?: string; secao?: string };
  const [closed, setClosed] = useState<Record<string, boolean>>(() => initialClosedChapters(chapters));
  return (
    <nav aria-label="Sumário do e-book">
      <ol className="space-y-2">
        {chapters.map((c) => {
          const isOpen = !closed[c.slug];
          return (
            <li key={c.slug}>
              <div className="flex items-start gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="mt-1 size-5 rounded p-0.5 text-muted-foreground"
                  aria-expanded={isOpen}
                  aria-label={`${isOpen ? "Recolher" : "Expandir"} ${c.title}`}
                  onClick={() => setClosed((s) => ({ ...s, [c.slug]: isOpen }))}
                >
                  <ChevronDown className={`size-4 transition-transform ${isOpen ? "" : "-rotate-90"}`} />
                </Button>
                <Link
                  to="/ebook/$capitulo"
                  params={{ capitulo: c.slug }}
                  onClick={onNavigate}
                  className={`flex-1 rounded px-1 py-0.5 text-sm font-semibold ${c.isFront ? "uppercase tracking-widest text-xs text-primary" : ""} ${params.capitulo === c.slug && !params.secao ? "text-primary" : ""}`}
                >
                  {c.title}
                </Link>
              </div>
              {isOpen && (
                <ol className="ml-6 mt-1 space-y-0.5 border-l pl-3">
                  {c.sections.map((s, i) => {
                    const current = params.capitulo === c.slug && params.secao === s.slug;
                    const groupStart = s.group && s.group !== c.sections[i - 1]?.group;
                    return (
                      <li key={s.slug} className={s.group ? "pl-3" : undefined}>
                        {groupStart && <p className="-ml-6 py-1 pl-3 text-sm text-muted-foreground">{s.group}</p>}
                        <Link
                          to="/ebook/$capitulo/$secao"
                          params={{ capitulo: c.slug, secao: s.slug }}
                          onClick={onNavigate}
                          aria-current={current ? "page" : undefined}
                          className={`-ml-[13px] block border-l-2 py-1 pl-3 text-sm ${current ? "border-primary bg-accent font-semibold text-accent-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                        >
                          {s.title}
                        </Link>
                        {current && s.subsections.length > 0 && (
                          <ol className="ml-3 space-y-0.5 py-1">
                            {s.subsections.map((sub) => (
                              <li key={sub.id}>
                                <a href={`#${sub.id}`} onClick={onNavigate} className={`block py-0.5 text-xs hover:text-foreground ${sub.major ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{sub.title}</a>
                              </li>
                            ))}
                          </ol>
                        )}
                      </li>
                    );
                  })}
                </ol>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function EbookLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1">
      <aside className={`sticky top-16 hidden h-[calc(100vh-4rem)] shrink-0 overflow-y-auto border-r bg-muted/40 p-5 lg:block ${collapsed ? "w-14" : "w-80"}`}>
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="mb-4 flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Mostrar sumário" : "Recolher sumário"}
        >
          <ListTree className="size-4" /> {!collapsed && "Sumário"}
        </button>
        {!collapsed && (
          <div className="space-y-5">
            <SearchBox />
            <Toc />
            <div className="border-t pt-4"><MaterialAction linkKey={EBOOK_PDF_KEY} label="Baixar PDF original" /></div>
          </div>
        )}
      </aside>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3 border-b px-5 py-3 lg:hidden">
          <button onClick={() => setMobileOpen(true)} className="flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-semibold">
            <ListTree className="size-4" /> Sumário e busca
          </button>
          <Download className="hidden" aria-hidden />
        </div>
        <Outlet />
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Sumário">
          <div className="absolute inset-0 bg-navy/60" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm space-y-5 overflow-y-auto bg-background p-5">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg">Sumário</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Fechar sumário"><X className="size-5" /></button>
            </div>
            <SearchBox onDone={() => setMobileOpen(false)} />
            <Toc onNavigate={() => setMobileOpen(false)} />
            <MaterialAction linkKey={EBOOK_PDF_KEY} label="Baixar PDF original" />
          </div>
        </div>
      )}
    </div>
  );
}
