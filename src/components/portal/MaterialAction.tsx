import { Download, ExternalLink, Clock } from "lucide-react";
import { getLink } from "@/content/links";
import { Button } from "@/components/ui/button";

export function MaterialAction({ linkKey, external, label }: { linkKey?: string | undefined; external?: boolean | undefined; label?: string | undefined }) {
  const url = getLink(linkKey);
  if (!url) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md bg-muted px-3 py-1.5 text-sm text-muted-foreground">
        <Clock className="size-4" aria-hidden /> Material em preparação
      </span>
    );
  }
  return (
    <Button asChild size="sm" variant="outline">
      <a href={url} target="_blank" rel="noopener noreferrer">
        {external ? <ExternalLink className="size-4" aria-hidden /> : <Download className="size-4" aria-hidden />}
        {label ?? (external ? "Abrir" : "Baixar")}
      </a>
    </Button>
  );
}

export function SampleBadge({ children = "Conteúdo de exemplo" }: { children?: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-lavender bg-secondary px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-secondary-foreground">
      {children}
    </span>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="border-b bg-muted/60">
      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>}
        <h1 className="mt-2 text-4xl md:text-5xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-lg text-muted-foreground">{children}</div>}
      </div>
    </header>
  );
}
