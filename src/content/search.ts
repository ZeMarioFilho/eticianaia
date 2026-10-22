import { chapters } from "./ebook";

export type SearchHit = {
  chapterSlug: string;
  sectionSlug?: string;
  anchor?: string;
  title: string;
  chapterTitle: string;
  snippet: string;
};

export const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

type Entry = Omit<SearchHit, "snippet"> & { text: string };

function buildIndex(): Entry[] {
  const out: Entry[] = [];
  for (const c of chapters) {
    out.push({ chapterSlug: c.slug, title: c.title, chapterTitle: c.title, text: [c.title, ...c.intro].join(" ") });
    for (const s of c.sections) {
      out.push({ chapterSlug: c.slug, sectionSlug: s.slug, title: s.title, chapterTitle: c.title, text: [s.title, ...s.paragraphs].join(" ") });
      for (const sub of s.subsections) {
        out.push({ chapterSlug: c.slug, sectionSlug: s.slug, anchor: sub.id, title: sub.title, chapterTitle: c.title, text: [sub.title, ...sub.paragraphs].join(" ") });
      }
    }
  }
  return out;
}

const index = buildIndex();

export function searchEbook(query: string): SearchHit[] {
  const q = normalize(query.trim());
  if (q.length < 2) return [];
  return index.flatMap((e) => {
    const pos = normalize(e.text).indexOf(q);
    if (pos < 0) return [];
    const start = Math.max(0, pos - 70);
    const end = Math.min(e.text.length, pos + q.length + 90);
    const snippet = (start > 0 ? "…" : "") + e.text.slice(start, end) + (end < e.text.length ? "…" : "");
    const { text: _t, ...rest } = e;
    return [{ ...rest, snippet }];
  });
}
