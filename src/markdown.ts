import MarkdownIt from "markdown-it";

// Markdown volontairement limité : italique, gras, `badge`, liens et retours à la ligne.
// Pas de titres, listes, HTML… : ce qui n'est pas reconnu est affiché tel quel.
const md = new MarkdownIt("zero", { breaks: true }).enable([
  "emphasis",
  "backticks",
  "link",
  "autolink",
  "entity",
  "escape",
  "newline",
]);

/** Convertit un texte markdown (sans paragraphe autour) en HTML. */
export function markdownToHtml(text: string): string {
  return md.renderInline(text);
}
