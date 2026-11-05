import { Download, ExternalLink, Clock, Play } from "lucide-react";
import { getLink } from "@/content/links";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function MaterialAction({ linkKey, external, label }: { linkKey?: string | undefined; external?: boolean | undefined; label?: string | undefined }) {
  const url = getLink(linkKey);
  if (!url) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md bg-muted px-3 py-1.5 text-sm text-muted-foreground">
        <Clock className="size-4" aria-hidden /> Material em preparação
      </span>
    );
  }
  const kind = mediaKind(url);
  if (kind === "audio") {
    return <audio controls preload="none" src={url} className="w-80 max-w-full" aria-label="Ouvir áudio">Seu navegador não reproduz áudio.</audio>;
  }
  if (kind === "video") {
    return (
      <Dialog>
        <DialogTrigger asChild>
          <Button size="sm" variant="outline">
            <Play className="size-4" aria-hidden /> Assistir vídeo
          </Button>
        </DialogTrigger>
        <DialogContent className="w-fit max-w-[95vw] max-h-[90vh] justify-items-center p-2 pt-10 sm:p-4 sm:pt-10" aria-label="Assistir vídeo">
          <DialogTitle className="sr-only">Vídeo-resumo</DialogTitle>
          <video controls autoPlay playsInline src={url} className="block max-h-[calc(90vh-4rem)] w-auto max-w-full rounded-md bg-muted object-contain">Seu navegador não reproduz vídeo.</video>
        </DialogContent>
      </Dialog>
    );
  }
  if (kind === "image") {
    const name = decodeURIComponent(url.split("/").pop() ?? "imagem.png");
    return (
      <Button asChild size="sm" variant="outline">
        <a href={url} download={name}>
          <Download className="size-4" aria-hidden /> Baixar
        </a>
      </Button>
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

/** Tipo de mídia pelo endereço do arquivo: áudio/vídeo tocam na página, imagens são baixadas. */
export function mediaKind(url: string): "audio" | "video" | "image" | "other" {
  const ext = url.split("?")[0]!.split(".").pop()?.toLowerCase() ?? "";
  if (["m4a", "mp3", "ogg", "wav", "aac"].includes(ext)) return "audio";
  if (["mp4", "webm", "mov"].includes(ext)) return "video";
  if (["png", "jpg", "jpeg", "webp", "gif"].includes(ext)) return "image";
  return "other";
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
