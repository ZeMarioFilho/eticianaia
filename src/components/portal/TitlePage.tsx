import type { Section } from "@/content/ebook-parser";
import { getTitlePage } from "@/content/title-page";

export function TitlePage({ section }: { section: Section }) {
  const data = getTitlePage(section);
  return (
    <div className="title-page-composition">
      <div className="title-page-copy">
        <p className="title-page-identification">{data.identification}</p>
        <div className="title-page-rule" aria-hidden="true" />
        <h1>{data.title}</h1>
        <p className="title-page-subtitle">{data.subtitle}</p>
        <div className="title-page-credits">
          <p>{data.author}</p>
          <div className="title-page-imprint"><span>{data.year}</span><span>{data.place}</span></div>
        </div>
      </div>
      <figure className="title-page-stage" aria-label="Capa original do e-book em perspectiva">
        <div className="title-page-book">
          <img src={data.coverUrl} alt="Capa original do e-book A Inteligência Invisível, de José Mário Souza" width={753} height={1079} fetchPriority="high" />
        </div>
      </figure>
    </div>
  );
}