/**
 * Converte o Markdown de um capítulo na estrutura usada pelo leitor.
 * Convenção: `#` título do capítulo, `##` seção (uma página), `###` subseção (âncora no sumário).
 * Níveis `####` ou mais ficam dentro do texto da subseção.
 */
export type Subsection = { id: string; title: string; markdown: string };
export type Section = { slug: string; title: string; markdown: string; subsections: Subsection[] };
export type Chapter = {
  slug: string;
  number: number;
  title: string;
  isSample: boolean;
  intro: string;
  sections: Section[];
};

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/^[\d.\s]+/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { meta: {}, body: raw };
  const meta: Record<string, string> = {};
  for (const line of m[1]!.split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  return { meta, body: raw.slice(m[0].length) };
}

export function parseChapterMarkdown(raw: string): Chapter {
  const { meta, body } = parseFrontmatter(raw);
  const used = new Set<string>();
  const unique = (base: string) => {
    let s = base || "secao";
    let n = 2;
    while (used.has(s)) s = `${base}-${n++}`;
    used.add(s);
    return s;
  };

  let title = meta["title"] ?? "";
  const intro: string[] = [];
  const sections: Section[] = [];
  let sec: Section | undefined;
  let sub: Subsection | undefined;
  const buf: string[] = [];
  const flush = () => {
    const text = buf.join("\n").trim();
    buf.length = 0;
    if (sub) sub.markdown = text;
    else if (sec) sec.markdown = text;
    else if (text) intro.push(text);
  };

  for (const line of body.split(/\r?\n/)) {
    const h = line.match(/^(#{1,3})\s+(.*)$/);
    if (h) {
      const level = h[1]!.length;
      const text = h[2]!.trim();
      flush();
      if (level === 1) {
        if (!meta["title"]) title = text;
        sec = undefined;
        sub = undefined;
      } else if (level === 2) {
        sub = undefined;
        sec = { slug: unique(slugify(text)), title: text, markdown: "", subsections: [] };
        sections.push(sec);
      } else if (sec) {
        sub = { id: unique(slugify(text)), title: text, markdown: "" };
        sec.subsections.push(sub);
      } else {
        buf.push(line);
      }
      continue;
    }
    buf.push(line);
  }
  flush();

  return {
    slug: meta["slug"] ?? slugify(title),
    number: Number(meta["number"] ?? 0),
    title,
    isSample: meta["sample"] === "true",
    intro: intro.join("\n\n"),
    sections,
  };
}

/** Remove a marcação Markdown, mantendo apenas o texto (para a busca). */
export function markdownToPlain(md: string): string {
  return md
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/\[\^[^\]]+\]:?/g, "")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__|\*|_|`)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
