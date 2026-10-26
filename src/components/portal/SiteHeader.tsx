import { Link } from "@tanstack/react-router";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";

const nav = [
  { to: "/", label: "Início", exact: true },
  { to: "/ebook", label: "E-book" },
  { to: "/plano-de-ensino", label: "Plano de Ensino" },
  { to: "/aulas", label: "Aulas" },
  { to: "/materiais", label: "Materiais" },
  { to: "/referencias", label: "Referências" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const linkCls = "rounded-md px-3 py-2 text-sm font-medium text-navy-foreground/80 transition-colors hover:text-navy-foreground hover:bg-navy-foreground/10";
  const active = { className: "text-navy-foreground bg-navy-foreground/15" };
  return (
    <header className="sticky top-0 z-40 bg-navy text-navy-foreground shadow-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2 font-display text-lg leading-tight" onClick={() => setOpen(false)}>
          <Sparkles className="size-5 text-lavender" aria-hidden />
          <span>Ética e Implicações Sociais da IA</span>
        </Link>
        <nav aria-label="Principal" className="hidden md:flex md:gap-1">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className={linkCls} activeProps={active} activeOptions={{ exact: "exact" in n }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <button
          className="rounded-md p-2 md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <nav aria-label="Principal (móvel)" className="flex flex-col gap-1 border-t border-navy-foreground/10 px-5 pb-4 pt-2 md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className={linkCls} activeProps={active} activeOptions={{ exact: "exact" in n }} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-navy text-navy-foreground/80">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 md:grid-cols-2">
        <div>
          <p className="font-display text-lg text-navy-foreground">Ética e Implicações Sociais da Inteligência Artificial</p>
          <p className="mt-2 text-sm">Disciplina de pós-graduação. Portal de acesso público aos conteúdos.</p>
        </div>
        <div className="text-sm md:text-right">
          <p>Conteúdo produzido pelo Prof. José Mário Souza · 2026</p>
          <p className="mt-2 flex gap-4 md:justify-end">
            <Link to="/ebook" className="hover:text-navy-foreground">E-book</Link>
            <Link to="/materiais" className="hover:text-navy-foreground">Materiais</Link>
            <Link to="/referencias" className="hover:text-navy-foreground">Referências</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
