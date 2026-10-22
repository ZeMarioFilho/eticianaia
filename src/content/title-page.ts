import type { Section } from "./ebook-parser";
import cover from "@/assets/ebook-capa.png.asset.json";

/** Presentation fields come from the existing source, never a second editorial copy. */
export function getTitlePage(section: Section) {
  const paragraphs = section.markdown.split(/\n\s*\n/).map((p) => p.replace(/\*\*/g, "").trim());
  const [title = "", subtitle = "", identification = "", author = "", year = "", place = ""] = paragraphs;
  const displayTitle = title.toLocaleLowerCase("pt-BR").split(" ").map((word, i) =>
    i > 0 && ["e", "da", "de", "do", "das", "dos"].includes(word) ? word : word.charAt(0).toLocaleUpperCase("pt-BR") + word.slice(1)
  ).join(" ");
  return { title: displayTitle, subtitle, identification, author, year, place, coverUrl: cover.url, coverWidth: 1024, coverHeight: 1536 };
}