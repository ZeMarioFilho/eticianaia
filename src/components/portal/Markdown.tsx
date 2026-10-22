import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import { slugify } from "@/content/ebook-parser";

const editorialSchema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), "mark"],
  attributes: { ...defaultSchema.attributes, mark: [["dataTone", "magenta", "yellow", "cyan", "green"]] },
};

function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return "";
}

/** Renderiza o texto do e-book (GFM: listas, tabelas, notas de rodapé). */
export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw, [rehypeSanitize, editorialSchema]]}
      components={{
        h4: ({ children: c }) => <h4 id={slugify(textOf(c))} className="scroll-mt-24">{c}</h4>,
        a: ({ href, children: c }) => (
          <a href={href} className="text-primary underline underline-offset-4" {...(href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {c}
          </a>
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
