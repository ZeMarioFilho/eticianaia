/**
 * Converte o Markdown de um capítulo na estrutura usada pelo leitor.
 *
 * Convenção:
 * - `#` título do capítulo (opcional; o título vem do cabeçalho do arquivo);
 * - `##` seção = uma página; `###` subseção = âncora no sumário; `####`+ dentro do texto.
 * - Cabeçalho `pages: 1.4.1., 1.4.2.` → os `###` com essas numerações viram páginas próprias.
 *   O `##` que os contém vira apenas agrupador no sumário (sem página); os demais `###`
 *   do grupo ficam no fim da página anterior (destaque "major") e os `####` viram âncoras.
 * - `kind: front` marca a seção de abertura (sem número de capítulo).
 */
export type Subsection = { id: string; title: string; markdown: string; major?: boolean };
export type Section = {
  slug: string;
  title: string;
  markdown: string;
  subsections: Subsection[];
  group?: string;
  centered?: boolean;
};
export type Chapter = {
  slug: string;
  number: number;
  title: string;
  isSample: boolean;
  isFront: boolean;
  startSlug?: string;
  intro: string;
  sections: Section[];
  /** Endereços antigos de seção → novo endereço. */
  redirects: Record<string, string>;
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
  for (const line of (m[1] ?? "").split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  return { meta, body: raw.slice(m[0].length) };
}

const list = (v?: string) => (v ? v.split(",").map((x) => x.trim()).filter(Boolean) : []);

export function parseChapterMarkdown(raw: string): Chapter {
  const { meta, body } = parseFrontmatter(raw);
  const pageStarts = new Set(list(meta["pages"]));
  const centered = new Set(list(meta["centered"]));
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
  const redirects: Record<string, string> = Object.fromEntries(
    list(meta["redirects"]).flatMap((entry) => {
      const [from, to] = entry.split("=").map((value) => value.trim());
      return from && to ? [[from, to]] : [];
    }),
  );
  let sec: Section | undefined;
  let secIsPage = false; // página criada a partir de um `###` listado em `pages`
  let group: { title: string; slug: string; first: boolean } | undefined;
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
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    const level = h?.[1]?.length ?? 0;
    const text = h?.[2]?.trim() ?? "";
    if (!h || (level === 4 && !secIsPage)) {
      buf.push(line);
      continue;
    }
    flush();
    if (level === 1) {
      if (!meta["title"]) title = text;
      sec = undefined;
      sub = undefined;
      group = undefined;
      secIsPage = false;
    } else if (level === 2) {
      sub = undefined;
      group = undefined;
      secIsPage = false;
      const slug = unique(slugify(text));
      sec = { slug, title: text, markdown: "", subsections: [], ...(centered.has(slug) ? { centered: true } : {}) };
      sections.push(sec);
    } else if (level === 3) {
      const num = text.split(/\s+/)[0] ?? "";
      if (pageStarts.has(num)) {
        if (sec && !secIsPage) {
          // o `##` atual vira agrupador
          if (sec.markdown || sec.subsections.length) {
            throw new Error(`"${sec.title}" tem conteúdo próprio e não pode virar agrupador`);
          }
          sections.splice(sections.indexOf(sec), 1);
          group = { title: sec.title, slug: sec.slug, first: true };
        }
        sub = undefined;
        secIsPage = true;
        sec = { slug: unique(slugify(text)), title: text, markdown: "", subsections: [], ...(group ? { group: group.title } : {}) };
        if (group?.first) {
          redirects[group.slug] = sec.slug;
          group.first = false;
        }
        sections.push(sec);
      } else if (sec) {
        sub = { id: unique(slugify(text)), title: text, markdown: "", ...(secIsPage ? { major: true } : {}) };
        sec.subsections.push(sub);
      } else {
        buf.push(line);
      }
    } else if (sec) {
      sub = { id: unique(slugify(text)), title: text, markdown: "" };
      sec.subsections.push(sub);
    }
  }
  flush();

  return {
    slug: meta["slug"] ?? slugify(title),
    number: Number(meta["number"] ?? 0),
    title,
    isSample: meta["sample"] === "true",
    isFront: meta["kind"] === "front",
    ...(meta["start"] ? { startSlug: meta["start"] } : {}),
    intro: intro.join("\n\n"),
    sections,
    redirects,
  };
}

/** Remove a marcação Markdown, mantendo apenas o texto (para a busca). */
export function markdownToPlain(md: string): string {
  return md
    .replace(/<[^>]*>/g, "")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/\[\^[^\]]+\]:?/g, "")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__|\*|_|`)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
