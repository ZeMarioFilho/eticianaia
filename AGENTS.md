<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Lesson schedule fields are nullable; an undated lesson shows a pending-date label and no time, so postponed classes never retain a superseded slot.
- Reader entry and initial TOC state are centralized in `src/lib/ebook-navigation.ts`; keep `/ebook` as a permanent redirect so existing published links remain usable.
- All portal content (e-book, aulas, materiais, referências) lives in `src/content/`; UI reads from it — add content there, never hardcode in routes.
- Lesson case-study navigation and sections render only when the lesson has case-study resources, so an empty list removes the section without affecting other lessons.
- File URLs live only in `src/content/links.ts`; a null link renders "Material em preparação" (never fake download links).
- E-book chapters are Markdown files in `src/content/ebook/*.md` (frontmatter: slug, number, title, sample, optional kind: front, start, centered, pages); `##` = page, `###` = TOC anchor; `pages:` lists `###` numbers that become own pages (their `##` becomes a TOC group, old slug redirects). Parsed by `src/content/ebook-parser.ts` — structure goes in frontmatter, text stays verbatim from the source PDF.
- Chapter frontmatter can declare `redirects: old-slug=new-slug` for pages removed by an author revision, so existing reader links remain usable without retaining superseded content.
- `scripts/pdf_to_markdown.py` (`--indent` for first-line-indented PDFs, `--plain-headings` for unnumbered bold block headings) converts a chapter PDF to that Markdown format; always diff the output words against the PDF before committing, because PDF exports may encode numbering and bullet glyphs differently.
- PDF editorial highlights use allowlisted `<mark data-tone>` in Markdown, rendered with raw HTML parsing followed by sanitization; the search index strips those tags so formatting never becomes searchable text. Chapter-specific extraction flags preserve the source without changing earlier chapters.
- The title-page presentation is scoped to the front matter's `folha-de-rosto` section; its display fields are derived from existing Markdown in `src/content/title-page.ts`, the cover image is shown unmodified and flat (no CSS 3D book mockup) on the same background as the rest of the e-book, to avoid duplicating editorial content or affecting other reading pages.
- Class schedules live per turma in `src/content/turmas.ts` (first entry = current turma, shown by default in tabs); lesson content stays shared in `aulas.ts`, so a new turma only adds dates.
