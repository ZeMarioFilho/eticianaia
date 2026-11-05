import aula01Slides from "@/assets/aula-01-slides.pdf.asset.json";
import aula01Audio from "@/assets/aula-01-audio.m4a.asset.json";
import aula01VideoResumo from "@/assets/aula-01-video-resumo.mp4.asset.json";
import aula01Infografico from "@/assets/aula-01-infografico.png.asset.json";
import aula01MapaMental from "@/assets/aula-01-mapa-mental.png.asset.json";
import aula02Slides from "@/assets/aula-02-slides.pdf.asset.json";
import aula02Audio from "@/assets/aula-02-audio.m4a.asset.json";
import aula02VideoResumo from "@/assets/aula-02-video-resumo.mp4.asset.json";
import aula02Infografico from "@/assets/aula-02-infografico.png.asset.json";
import aula02MapaMental from "@/assets/aula-02-mapa-mental.png.asset.json";
import ebookPdf from "@/assets/ebook.pdf.asset.json";
import planoEnsino from "@/assets/plano-de-ensino.pdf.asset.json";
import aula03Slides from "@/assets/aula-03-slides.pdf.asset.json";
import aula03Audio from "@/assets/aula-03-audio.m4a.asset.json";
import aula03VideoResumo from "@/assets/aula-03-video-resumo.mp4.asset.json";
import aula03Infografico from "@/assets/aula-03-infografico.png.asset.json";
import aula03MapaMental from "@/assets/aula-03-mapa-mental.png.asset.json";
import aula04Slides from "@/assets/aula-04-slides.pdf.asset.json";
import aula04Audio from "@/assets/aula-04-audio.m4a.asset.json";
import aula04VideoResumo from "@/assets/aula-04-video-resumo.mp4.asset.json";
import aula04Infografico from "@/assets/aula-04-infografico.png.asset.json";
import aula04MapaMental from "@/assets/aula-04-mapa-mental.png.asset.json";
import aula05Slides from "@/assets/aula-05-slides.pdf.asset.json";
import aula05Audio from "@/assets/aula-05-audio.m4a.asset.json";
import aula05VideoResumo from "@/assets/aula-05-video-resumo.mp4.asset.json";
import aula05Infografico from "@/assets/aula-05-infografico.png.asset.json";
import aula05MapaMental from "@/assets/aula-05-mapa-mental.png.asset.json";
import aula06Slides from "@/assets/aula-06-slides.pdf.asset.json";
import aula06Audio from "@/assets/aula-06-audio.m4a.asset.json";
import aula06VideoResumo from "@/assets/aula-06-video-resumo.mp4.asset.json";
import aula06Infografico from "@/assets/aula-06-infografico.png.asset.json";
import aula06MapaMental from "@/assets/aula-06-mapa-mental.png.asset.json";

/**
 * Configuração central dos endereços dos arquivos.
 * Substitua `null` pelo endereço real (ou atualize quando um link temporário expirar).
 * Links `null` exibem "Material em preparação" na interface.
 */
export const fileLinks: Record<string, string | null> = {
  "ebook-pdf": ebookPdf.url,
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
  "aula-2-slides": aula02Slides.url,
  "aula-2-audio": aula02Audio.url,
  "aula-2-video-resumo": aula02VideoResumo.url,
  "aula-2-infografico": aula02Infografico.url,
  "aula-2-mapa-mental": aula02MapaMental.url,
  "aula-3-slides": aula03Slides.url,
  "aula-3-audio": aula03Audio.url,
  "aula-3-video-resumo": aula03VideoResumo.url,
  "aula-3-infografico": aula03Infografico.url,
  "aula-3-mapa-mental": aula03MapaMental.url,
  "aula-4-slides": aula04Slides.url,
  "aula-4-audio": aula04Audio.url,
  "aula-4-video-resumo": aula04VideoResumo.url,
  "aula-4-infografico": aula04Infografico.url,
  "aula-4-mapa-mental": aula04MapaMental.url,
  "aula-5-slides": aula05Slides.url,
  "aula-5-audio": aula05Audio.url,
  "aula-5-video-resumo": aula05VideoResumo.url,
  "aula-5-infografico": aula05Infografico.url,
  "aula-5-mapa-mental": aula05MapaMental.url,
  "aula-6-slides": aula06Slides.url,
  "aula-6-audio": aula06Audio.url,
  "aula-6-video-resumo": aula06VideoResumo.url,
  "aula-6-infografico": aula06Infografico.url,
  "aula-6-mapa-mental": aula06MapaMental.url,
};

export function getLink(key?: string): string | null {
  if (!key) return null;
  const url = fileLinks[key];
  return url && url.trim() ? url : null;
}
