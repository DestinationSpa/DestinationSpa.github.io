import { Fragment, type ElementType, type ReactNode } from "react";
import { imageUrls } from "../images";
import { markdownToHtml } from "../markdown";
import type { ImageName, Markdown as MarkdownText } from "../types";

/** Texte markdown affiché dans la balise `as` : <Markdown as="h5" text="Soin `01:00`" />. */
export function Markdown({ as: Tag = "span", text, className }: { as?: ElementType; text: MarkdownText; className?: string }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: markdownToHtml(text) }} />;
}

/** Un <p> par paragraphe. */
export function Paragraphs({ texts = [] }: { texts?: MarkdownText[] }) {
  return texts.map((text, i) => <Markdown key={i} as="p" text={text} />);
}

/**
 * Titre d'une section, précédé d'une flèche « retour » (visible seulement quand
 * la section est ouverte) qui ramène à l'ancre `backTo` ("" = accueil).
 * La flèche est à l'intérieur du lien qui ouvre la section : son clic est
 * intercepté par le script de src/pages/index.astro.
 */
export function SectionTitle({ level, title = "", backTo }: { level: 3 | 4; title?: MarkdownText; backTo: string }) {
  const Heading = level === 3 ? "h3" : "h4";
  return (
    <Heading>
      <span className="back" data-back={backTo}>
        <span />
      </span>
      <Markdown text={title} />
    </Heading>
  );
}

export function Figure({ image }: { image: ImageName }) {
  return (
    <figure>
      <img src={imageUrls[image]} alt="" />
    </figure>
  );
}

/** Affiche les cartes deux par deux : un <br> toutes les deux cartes. */
export function TwoPerRow({ children }: { children: ReactNode[] }) {
  return children.map((child, i) => (
    <Fragment key={i}>
      {i > 0 && i % 2 === 0 && <br />}
      {child}
    </Fragment>
  ));
}
