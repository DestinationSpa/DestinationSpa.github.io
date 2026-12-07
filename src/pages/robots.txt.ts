// Consignes pour les robots des moteurs de recherche : tout est permis, et voici le plan du site.
// (Les maquettes restent hors de Google grâce à leur balise noindex.)
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", site).href}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
