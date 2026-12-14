// Maquette V4 « Destination » : les prestations regroupées en destinations (voyages),
// et les textes propres à cette maquette.
//
// NOUVEAU CONTENU (à relire) : titres poétiques, phrases d'accroche, valeurs, textes de
// la page d'accueil. Les durées, prix et descriptions des soins viennent toujours de content.ts.
import { KALENDES_PUBLIC_URL } from "../../kalendes";
import { allSoins, contact, maps, univers, type Soin } from "../../lib/site";

export interface Destination {
  slug: string;
  /** Titre « voyage » : Escale relaxation… */
  title: string;
  /** Ce que c'est concrètement : Massages bien-être… */
  kind: string;
  /** Phrase courte, sensorielle. */
  phrase: string;
  image: string;
  /** Trois mots d'ambiance. */
  mood: string;
  /** Texte d'introduction de la page (markdown), en plus des descriptions de catégories. */
  intro: string[];
  soins: Soin[];
  /** Mise en avant sur l'accueil (grandes images) ou dans « autres escales ». */
  featured: boolean;
}

const byKey = (key: string) => {
  const soin = allSoins.find((s) => s.key === key);
  if (!soin) throw new Error(`V4 : prestation ${key} introuvable dans content.ts`);
  return soin;
};
const byCategory = (id: number) => univers.find((u) => u.id === id);

type Config = Omit<Destination, "soins" | "intro"> & {
  /** Catégories entières de content.ts… */
  categories?: number[];
  /** …ou prestations choisies ("catégorie-prestation"). */
  keys?: string[];
  /** Prestations à retirer d'une catégorie (montrées dans une autre destination). */
  except?: string[];
};

const config: Config[] = [
  {
    slug: "escale-relaxation",
    title: "Escale relaxation",
    kind: "Massages bien-être",
    phrase: "Des modelages venus des quatre coins du monde, pour relâcher chaque tension.",
    image: "MODG_0",
    mood: "Lâcher-prise · chaleur des mains · silence",
    categories: [200],
    except: ["200-450", "200-500"],
    featured: true,
  },
  {
    slug: "voyage-sensoriel",
    title: "Voyage sensoriel",
    kind: "Rituels corps",
    phrase: "Gommage, enveloppement, modelage : un rituel complet aux senteurs d'ailleurs.",
    image: "MODG_polynesien",
    mood: "Baobab · monoï · argan",
    keys: ["150-100", "150-150", "150-200", "150-250", "150-260"],
    featured: true,
  },
  {
    slug: "parenthese-chaleur",
    title: "Parenthèse chaleur",
    kind: "Hammam & sauna japonais",
    phrase: "La vapeur parfumée du hammam ou la chaleur douce des infrarouges : on ralentit, on respire.",
    image: "PRES_hammam",
    mood: "Vapeur · aromathérapie · infrarouges",
    keys: ["150-300", "150-310", "150-270", "150-280", "200-450", "200-500"],
    featured: true,
  },
  {
    slug: "destination-beaute",
    title: "Destination beauté",
    kind: "Soins visage bio",
    phrase: "Des soins bio sur mesure, pensés pour votre peau, à chaque âge de la vie.",
    image: "absolu_lift",
    mood: "Éclat · fermeté · douceur",
    categories: [100],
    featured: true,
  },
  {
    slug: "evasion-absolue",
    title: "Évasion absolue",
    kind: "Head Spa japonais",
    phrase: "Visage, cuir chevelu, infusion de plantes et vapeur : 90 minutes pour tout relâcher.",
    image: "HEAD_0",
    mood: "Infusion de plantes · vapeur · lâcher-prise",
    categories: [120],
    featured: true,
  },
  {
    slug: "escale-de-saison",
    title: "Escale de saison",
    kind: "Le soin éphémère",
    phrase: "Chaque saison, un soin nouveau, à découvrir avant qu'il ne reparte.",
    image: "SAIS_0",
    mood: "Chocolat noir · cacao · coquillages chauds",
    categories: [50],
    featured: true,
  },
  {
    slug: "escale-legerete",
    title: "Escale légèreté",
    kind: "Soins minceur",
    phrase: "Un accompagnement sur-mesure, en douceur, vers une silhouette plus légère.",
    image: "SNMC_madero",
    mood: "Bilan · madérothérapie · enveloppement",
    categories: [220],
    featured: false,
  },
  {
    slug: "escale-regard",
    title: "Escale regard",
    kind: "Cils, sourcils & maquillage",
    phrase: "Un regard ouvert, un teint lumineux, pour chaque occasion.",
    image: "BTRG_rehaussement",
    mood: "Cils · sourcils · mise en beauté",
    categories: [260, 270],
    featured: false,
  },
  {
    slug: "escale-douceur",
    title: "Escale douceur",
    kind: "Mains & pieds",
    phrase: "Prendre soin de ses mains et de ses pieds, enfin sans se presser.",
    image: "SOMP_0",
    mood: "Gommage · modelage · couleur",
    categories: [280],
    featured: false,
  },
  {
    slug: "premieres-escales",
    title: "Premières escales",
    kind: "Enfants & adolescents",
    phrase: "Des soins doux pour les peaux jeunes, dès 6 ans.",
    image: "SEEA_0",
    mood: "Douceur · détente · confiance",
    categories: [250],
    featured: false,
  },
  {
    slug: "peau-douce",
    title: "Peau douce",
    kind: "Épilations",
    phrase: "Des cires à la résine de pin et au beurre de karité, adaptées aux peaux sensibles.",
    image: "EPIL_0",
    mood: "Résine de pin · karité · précision",
    categories: [300],
    featured: false,
  },
  {
    slug: "douceur-durable",
    title: "Douceur durable",
    kind: "Épilation définitive IPL",
    phrase: "La lumière pulsée, après un diagnostic et un test flash, pour une peau lisse durablement.",
    image: "IPL_0",
    mood: "Diagnostic · lumière pulsée · forfaits",
    categories: [310],
    featured: false,
  },
];

const assigned = new Set<string>();

export const destinations: Destination[] = config.map(({ categories = [], keys = [], except = [], ...d }) => {
  const soins = [...categories.flatMap((id) => byCategory(id)?.soins ?? []), ...keys.map(byKey)].filter(
    (s) => !except.includes(s.key),
  );
  soins.forEach((s) => assigned.add(s.key));
  const intro = categories.flatMap((id) => byCategory(id)?.description ?? []);
  return { ...d, soins, intro };
});

// Une catégorie ajoutée plus tard dans content.ts apparaît automatiquement comme une destination.
for (const u of univers) {
  const rest = u.soins.filter((s) => !assigned.has(s.key));
  if (rest.length === 0) continue;
  destinations.push({
    slug: u.slug,
    title: u.name,
    kind: u.name,
    phrase: u.description[0] ?? "",
    image: u.image ?? rest.find((s) => s.image)?.image ?? "cabine-soin-visage-beautiran",
    mood: "",
    intro: u.description,
    soins: rest,
    featured: false,
  });
}

export const destinationOf = (soin: Soin) => destinations.find((d) => d.soins.includes(soin))!;
export const destinationUrl = (d: Destination) => `/v4/destinations/${d.slug}/`;
export const soinUrl = (soin: Soin) => `${destinationUrl(destinationOf(soin))}#soin-${soin.key}`;

/** Prix « à partir de » d'une destination. */
export const fromPrice = (d: Destination) => Math.min(...d.soins.map((s) => s.price));

// ---------------------------------------------------------------- accueil

/** Les étapes de l'itinéraire de la page d'accueil (ancres des sections). */
export const itinerary = [
  { id: "arrivee", label: "Arrivée" },
  { id: "decouverte", label: "Découverte" },
  { id: "destinations", label: "Votre destination" },
  { id: "experience", label: "L'expérience" },
  { id: "evasion", label: "Évasion" },
  { id: "retour", label: "Retour à soi" },
] as const;

/** Les rituels « signature », présentés comme un carnet de voyage. */
export const rituels = [
  { place: "Polynésie", soin: byKey("150-200"), image: "RICO_polynesie", notes: "Sable fin · monoï · frangipanier" },
  { place: "Afrique", soin: byKey("150-150"), image: "RICO_sabi_sabi", notes: "Graines de baobab · plantes d'Afrique" },
  { place: "Orient", soin: byKey("150-100"), image: "RICO_rite_hammam", notes: "Vapeur · savon noir · argan" },
  { place: "Amazonie", soin: byKey("150-250"), image: "RICO_amazonie", notes: "Sucre roux · noix du Brésil · acérola" },
  { place: "Japon", soin: byKey("150-260"), image: "celebration_japonaise", notes: "Sésame · lemongrass · jasmin" },
  { place: "Autour du monde", soin: byKey("200-100"), image: "MODG_tour_du_monde", notes: "Corps & visage · techniques du monde" },
];

export const valeurs = [
  { title: "Écoute", text: "Un moment pensé pour vous." },
  { title: "Douceur", text: "Des gestes qui invitent à ralentir." },
  { title: "Bienveillance", text: "Un espace où vous pouvez simplement être vous-même." },
  { title: "Déconnexion", text: "Quelques heures loin du quotidien." },
];

/**
 * Notes et avis publiés (relevés le 29 novembre 2026).
 * Google n'affiche pas la liste de ses avis sans compte : seule la note est reprise.
 * Les avis ci-dessous sont des avis vérifiés Kalendes (extraits, sans nom : Kalendes n'en publie pas).
 */
export const notes = [
  { source: "Google", note: 4.9, url: maps.reviews },
  { source: "Kalendes", note: 4.8, count: 13, url: KALENDES_PUBLIC_URL },
];

export const avis = [
  {
    stars: 5,
    text: "Tout est fait pour se sentir bien, les brumes, les lumières douces, la table de massage chauffée, le calme et la douceur de Marine. […] Le seul moment désagréable, c'est quand Marine dit « le soin est terminé » !",
    date: "octobre 2026",
  },
  {
    stars: 5,
    text: "Dès mon arrivée, l'ambiance est apaisante, on se sent tout de suite dans une bulle. Marine est douce, à l'écoute, et prend le temps de poser des questions avant le soin. […] Une vraie parenthèse pour soi, je reviendrai c'est sûr.",
    date: "avril 2026",
  },
  {
    stars: 5,
    text: "Un moment très reposant, dans un lieu calme, avec une petite musique relaxante, un ciel étoilé, des lumières douces, et Marine toujours à l'écoute.",
    date: "août 2026",
  },
];

/** Les univers de la boutique (d'après la boutique en ligne Kalendes). */
export const marques = [
  {
    name: "Les rituels du monde",
    text: "Gommage au sable fin de Bora Bora, huiles de douche Sabi Sabi ou Mille et Une Nuits, nectars… les senteurs de votre rituel, chez vous.",
    image: "RICO_spa",
  },
  {
    name: "Ekia",
    text: "Les soins visage bio de l'institut, à prolonger chez soi : Sublime pour les peaux matures, Éclat & Hydratation, Pureté, cosméceutiques…",
    image: "SVGE_0",
  },
  {
    name: "1944 Paris",
    text: "Maquillage et vernis vegan, fabriqués en France : rouges à lèvres, mascaras, teint, et toute une palette de vernis.",
    image: "SOMP_vernis",
  },
];

/** Ce que l'on trouve sur chaque réseau. */
export const reseaux = [
  {
    id: "instagram",
    name: "Instagram",
    text: "L'atmosphère de l'institut, les soins, les produits, les coulisses et les nouveautés.",
  },
  {
    id: "facebook",
    name: "Facebook",
    text: "Les actualités, offres, événements et informations pratiques de l'institut.",
  },
  {
    id: "tiktok",
    name: "TikTok",
    text: "Des vidéos courtes et spontanées : moments de détente, soins, découvertes.",
  },
] as const;

/** Lien de chaque réseau, lu dans content.ts (infos.contacts.socials). */
export const socialLinks = reseaux.flatMap((r) => {
  const url = contact.socials[r.id];
  return url ? [{ ...r, url }] : [];
});

/** « 60 min · 75 € », « 1 h 45 · 120 € » ou « 10 € » (sans durée). */
export function durationPrice(soin: Soin): string {
  const duration = soin.minutes ? (soin.minutes <= 60 ? `${soin.minutes} min` : soin.duration) : undefined;
  return [duration, soin.priceLabel].filter(Boolean).join(" · ");
}

/** 44.7000 → « 44°42′ N » (coordonnées affichées comme sur une carte ancienne). */
export function formatCoordinate(value: number, positive: string, negative: string): string {
  const abs = Math.abs(value);
  const degrees = Math.floor(abs);
  const minutes = Math.round((abs - degrees) * 60);
  return `${degrees}°${String(minutes).padStart(2, "0")}′ ${value >= 0 ? positive : negative}`;
}
