import type { Soin } from "../../lib/site";

/** Page d'un soin dans la maquette V3 : /v3/soins/rituels-corps/rite-du-hammam/ */
export const soinUrl = (s: Soin) => `/v3/soins/${s.category.slug}/${s.slug}/`;

/** "Polynésie" → ["P","O","L",…] pour l'effet « tableau à palettes ». */
export const flapLetters = (text: string) => [...text.toUpperCase()];
