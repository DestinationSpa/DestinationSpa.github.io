import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";

// Toutes les images du dossier images/, réduites (555 px de haut maximum,
// jamais agrandies) et converties en webp par Astro au moment du build.

const files = import.meta.glob<ImageMetadata>("/images/*", { eager: true, import: "default" });

/** Nom de l'image (fichier sans extension) → URL de la version optimisée. */
export const imageUrls: Record<string, string> = Object.fromEntries(
  await Promise.all(
    Object.entries(files).map(async ([path, image]) => {
      const name = path.replace(/^.*\//, "").replace(/\.[^.]+$/, "");
      const { src } = await getImage({ src: image, height: 555, format: "webp", quality: 88 });
      return [name, src];
    }),
  ),
);
