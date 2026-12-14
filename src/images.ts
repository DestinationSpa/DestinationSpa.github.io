import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";

// Toutes les images du dossier images/, converties en webp par Astro au moment du build.

const files = import.meta.glob<ImageMetadata>("/images/*", { eager: true, import: "default" });

/** Réduit chaque image pour qu'elle tienne dans `maxWidth` × `maxHeight` (jamais agrandie). */
async function optimize(maxWidth: number, maxHeight: number, quality: number): Promise<Record<string, string>> {
  return Object.fromEntries(
    await Promise.all(
      Object.entries(files).map(async ([path, image]) => {
        const name = path.replace(/^.*\//, "").replace(/\.[^.]+$/, "");
        const scale = Math.min(1, maxWidth / image.width, maxHeight / image.height);
        const { src } = await getImage({ src: image, width: Math.round(image.width * scale), format: "webp", quality });
        return [name, src];
      }),
    ),
  );
}

/** Nom de l'image (fichier sans extension) → URL de la version optimisée (555 px de haut maximum). */
export const imageUrls = await optimize(Infinity, 555, 88);

/** Versions grand format (1800 px maximum), pour les images plein écran des maquettes /v1, /v2, /v3. */
export const imageUrlsLarge = await optimize(1800, 1800, 80);

/**
 * Image de partage (Facebook, WhatsApp, Google…) : 1200 × 630, en JPEG (le webp n'est pas lu partout).
 * La salle d'attente de l'institut, recadrée.
 */
export const shareImage = {
  src: (
    await getImage({
      src: files["/images/salle-attente-institut-beaute-beautiran.jpg"]!,
      width: 1200,
      height: 630,
      fit: "cover",
      position: "center",
      format: "jpeg",
      quality: 82,
    })
  ).src,
  width: 1200,
  height: 630,
  alt: "La salle d'attente de l'institut Destination Spa à Beautiran",
};
