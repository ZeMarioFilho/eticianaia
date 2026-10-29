import aula01Slides from "@/assets/aula-01-slides.pdf.asset.json";
import aula01Audio from "@/assets/aula-01-audio.m4a.asset.json";
import aula01VideoResumo from "@/assets/aula-01-video-resumo.mp4.asset.json";
import aula01Infografico from "@/assets/aula-01-infografico.png.asset.json";
import aula01MapaMental from "@/assets/aula-01-mapa-mental.png.asset.json";
import planoEnsino from "@/assets/plano-de-ensino.pdf.asset.json";

/**
 * Configuração central dos endereços dos arquivos.
 * Substitua `null` pelo endereço real (ou atualize quando um link temporário expirar).
 * Links `null` exibem "Material em preparação" na interface.
 */
export const fileLinks: Record<string, string | null> = {
  "ebook-pdf": null,
  "plano-ensino-pdf": planoEnsino.url,
  "aula-1-slides": aula01Slides.url,
  "aula-1-audio": aula01Audio.url,
  "aula-1-video-resumo": aula01VideoResumo.url,
  "aula-1-infografico": aula01Infografico.url,
  "aula-1-mapa-mental": aula01MapaMental.url,
  "aula-1-estudo-caso": null,
  "aula-1-atividade": null,
  "aula-1-video": null,
  "aula-1-video-bolhas": "https://www.ted.com/talks/eli_pariser_beware_online_filter_bubbles",
  "aula-1-video-vigilancia": "https://www.ted.com/talks/mark_weinstein_the_rise_of_surveillance_capitalism",
  "aula-1-video-pensamento": "https://www.ted.com/talks/alex_jaimes_how_to_build_your_critical_ai_thinking_wheel",
};

export function getLink(key?: string): string | null {
  if (!key) return null;
  const url = fileLinks[key];
  return url && url.trim() ? url : null;
}
