// Plan du site pour les moteurs de recherche (https://spadestination.fr/sitemap.xml).
// Les pages de la V5 ; à la mise en ligne, elles passent indexables (voir enLigne dans src/mockups/v5/data.ts).
import type { APIRoute } from "astro";
import { pagesV5 } from "../mockups/v5/data";

export const GET: APIRoute = ({ site }) => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = pagesV5()
    .map((path) => `  <url>\n    <loc>${new URL(path, site).href}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
