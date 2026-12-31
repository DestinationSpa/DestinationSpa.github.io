// Maquette V5 « Départs » : les prestations regroupées en destinations, affichées comme
// un tableau des départs et des cartes d'embarquement, et le quiz « quel soin pour moi ».
//
// Les destinations reprennent les catégories (et sous-catégories) de la réservation
// Kalendes, dans le même ordre, relevées le 31 décembre 2026.
// Les durées, prix, descriptions et liens de réservation viennent toujours de content.ts.
//
// Phrases d'accroche, textes des marques et questions du quiz : rédigés pour le site, relus par Marine (décembre 2026).
import { KALENDES_PUBLIC_URL } from "../../kalendes";
import { allSoins, contact, maps, univers, type Soin } from "../../lib/site";

export interface Destination {
  slug: string;
  /** Le nom de la catégorie Kalendes : « Massages bien-être ». */
  title: string;
  /** Mot court du tableau des départs (10 lettres maximum) : « MASSAGES ». */
  board: string;
  /** Porte d'embarquement : A, B, C… */
  gate: string;
  /** Une phrase, simple. */
  phrase: string;
  image: string;
  /** Une seconde photo, sous la première, avec sa légende. */
  photo?: { image: string; caption: string };
  /** Textes de content.ts (descriptions des catégories). */
  intro: string[];
  /** Les sous-catégories Kalendes (une seule, sans titre, s'il n'y en a pas). */
  groups: { title?: string; soins: Soin[] }[];
  soins: Soin[];
}

const byKey = (key: string) => {
  const soin = allSoins.find((s) => s.key === key);
  if (!soin) throw new Error(`V5 : prestation ${key} introuvable dans content.ts`);
  return soin;
};
const descriptionOf = (id: number) => univers.find((u) => u.id === id)?.description ?? [];

type Config = Omit<Destination, "soins" | "intro" | "gate" | "groups"> & {
  /** Catégories de content.ts dont la description sert d'introduction. */
  introFrom?: number[];
  /** Sous-catégories, avec les prestations de content.ts ("catégorie-prestation"). */
  groups: { title?: string; keys: string[] }[];
};

// Prestations de content.ts volontairement absentes : celles qui ne sont pas (ou plus) sur
// Kalendes (Soins Absolus, Primordial, Précision, abonnement visage, Escale Japonaise,
// Été Indien, Éclat Express, Yoga Lips, Sourcils création de ligne) et les doublons
// (Massage indien du visage et Soin du regard flash, rangés comme sur Kalendes).
// Les cures (visage, sauna japonais) et le Passeport y sont, même s'ils ne se réservent pas en ligne (Marine, 14/12/2026).
const config: Config[] = [
  {
    slug: "soin-de-saison",
    title: "Soin de saison",
    board: "SAISON",
    phrase: "Chaque saison, un soin nouveau, à découvrir avant qu'il ne change.",
    image: "SAIS_0",
    introFrom: [50],
    groups: [{ keys: ["50-50", "50-100"] }],
  },
  {
    slug: "head-spa",
    title: "Head Spa",
    board: "HEAD SPA",
    phrase: "Un rituel japonais pour le visage et le cuir chevelu, avec infusion de plantes et vapeur, 1 h 30 pour tout relâcher.",
    image: "head-spa-japonais-beautiran-bordeaux",
    introFrom: [120],
    groups: [{ keys: ["120-50"] }],
  },
  // Rituels du monde et hammam / sauna séparés (Marine, 14/12/2026, comme sur Kalendes).
  {
    slug: "rituels",
    title: "Rituels du monde",
    board: "RITUELS",
    phrase: "Des voyages bien-être pour le corps, inspirés de traditions ancestrales.",
    image: "rituels-du-monde-soin-corps",
    introFrom: [150],
    groups: [{ keys: ["150-260", "150-100", "150-150", "150-200", "150-250"] }],
  },
  {
    slug: "hammam-sauna",
    title: "Hammam et sauna japonais",
    board: "HAMMAM",
    phrase: "Le hammam traditionnel et le sauna japonais, seul ou à deux : de vrais moments de déconnexion.",
    image: "PRES_hammam",
    groups: [{ keys: ["150-300", "150-270", "150-280", "150-310"] }],
  },
  {
    slug: "visage",
    title: "Soins du visage",
    board: "VISAGE",
    phrase: "Des soins bio sur mesure, pour chaque peau et chaque âge.",
    image: "soin-visage-bio-beautiran",
    photo: {
      image: "diagnostic-de-peau-soin-visage",
      caption: "Le diagnostic de peau, pour adapter le soin à vos besoins.",
    },
    introFrom: [100],
    groups: [
      { title: "Rides et fermeté", keys: ["100-50", "100-225", "100-420"] },
      { title: "Taches et grain de peau", keys: ["100-430", "100-470"] },
      { title: "Hydratation et apaisement", keys: ["100-410"] },
      { title: "Teint terne", keys: ["100-440", "100-480"] },
      { title: "Femmes enceintes", keys: ["100-450"] },
      { title: "Soin visage homme", keys: ["100-460"] },
      { title: "Cures de 6 soins", keys: ["100-425", "100-435"] },
    ],
  },
  // Regard et maquillage, à part des soins du visage (Marine, 14/12/2026, comme sur Kalendes).
  {
    slug: "regard-maquillage",
    title: "Regard et maquillage",
    board: "REGARD",
    phrase: "Cils, sourcils et maquillage 1944 Paris, pour toutes les occasions.",
    image: "regard-et-maquillage",
    introFrom: [270, 260],
    groups: [
      { title: "Maquillage", keys: ["270-100", "270-150", "270-200", "270-250"] },
      { title: "Beauté du regard", keys: ["260-150", "260-200", "260-250", "260-100"] },
    ],
  },
  // Le Passeport d'abord, puis du plus cher au moins cher ; les modelages d'une heure,
  // du plus doux au plus appuyé : polynésien, oriental, africain, bambou (Marine, 14/12/2026).
  {
    slug: "massages",
    title: "Massages bien-être",
    board: "MASSAGES",
    phrase: "Des modelages venus des quatre coins du monde, pour relâcher chaque tension.",
    image: "massage-dos-beautiran",
    introFrom: [200],
    groups: [{ keys: ["200-50", "200-100", "200-150", "200-200", "200-250", "200-300", "200-350", "200-400"] }],
  },
  {
    slug: "enfants-ados",
    title: "Soins enfants et ados",
    board: "ENFANTS",
    phrase: "Des soins doux pour les peaux jeunes, dès 6 ans.",
    image: "SEEA_0",
    introFrom: [250],
    groups: [{ keys: ["250-300", "250-100", "250-150", "250-250"] }],
  },
  {
    slug: "epilation-definitive",
    title: "Épilation définitive (IPL)",
    board: "DÉFINITIVE",
    phrase: "La lumière pulsée (IPL), après un diagnostic et un test flash.",
    image: "IPL_0",
    introFrom: [310],
    groups: [
      {
        keys: ["310-50", "310-100", "310-150", "310-200", "310-250", "310-300", "310-350", "310-400", "310-450", "310-500", "310-550"],
      },
    ],
  },
  {
    slug: "minceur",
    title: "Soins minceur",
    board: "MINCEUR",
    phrase: "Madérothérapie, enveloppements et drainage, avec un accompagnement personnalisé pour réharmoniser la silhouette.",
    image: "SNMC_madero",
    introFrom: [220],
    groups: [{ keys: ["220-100", "220-150", "220-200", "220-250", "220-300"] }],
  },
  {
    slug: "mains-pieds",
    title: "Soins des mains et pieds",
    board: "MAINS",
    phrase: "Des mains douces, des pieds légers, et le vernis semi-permanent vegan 1944 Paris.",
    image: "onglerie-vernis-semi-permanent-beautiran",
    introFrom: [280],
    groups: [{ keys: ["280-150", "280-200", "280-250", "280-300", "280-350"] }],
  },
  {
    slug: "epilations",
    title: "Épilations",
    board: "ÉPILATION",
    phrase: "Des cires à la résine de pin et au beurre de karité, pour les peaux sensibles.",
    image: "EPIL_0",
    introFrom: [300],
    groups: [
      {
        title: "À l'unité",
        keys: ["300-100", "300-200", "300-250", "300-300", "300-350", "300-375", "300-400", "300-450", "300-500", "300-550", "300-600"],
      },
      { title: "Forfaits", keys: ["300-700", "300-720", "300-730", "300-750", "300-800"] },
      { title: "Homme", keys: ["300-650", "300-660"] },
    ],
  },
];

/** Ordre des destinations : le même que les catégories de Kalendes (Marine, 14/12/2026). */
const kalendesOrder = [
  "soin-de-saison",
  "visage",
  "head-spa",
  "rituels",
  "massages",
  "hammam-sauna",
  "enfants-ados",
  "epilation-definitive",
  "minceur",
  "regard-maquillage",
  "mains-pieds",
  "epilations",
];
if (kalendesOrder.length !== config.length || config.some((d) => !kalendesOrder.includes(d.slug))) {
  throw new Error("V5 : kalendesOrder doit contenir chaque destination une fois");
}
config.sort((a, b) => kalendesOrder.indexOf(a.slug) - kalendesOrder.indexOf(b.slug));

export const destinations: Destination[] = config.map(({ introFrom = [], groups, ...d }, i) => {
  const resolved = groups.map((g) => ({ title: g.title, soins: g.keys.map(byKey) }));
  return {
    ...d,
    gate: String.fromCharCode(65 + i),
    intro: introFrom.flatMap(descriptionOf),
    groups: resolved,
    soins: resolved.flatMap((g) => g.soins),
  };
});

export const findDestination = (soin: Soin) => destinations.find((d) => d.soins.includes(soin));
export const destinationOf = (soin: Soin) => {
  const found = findDestination(soin);
  if (!found) throw new Error(`V5 : la prestation ${soin.key} n'est dans aucune destination`);
  return found;
};
/**
 * Adresse de chaque page de destination : le soin et la ville, comme on les tape dans Google
 * (« épilation définitive Beautiran »), avec des tirets entre les mots (Google les lit comme des espaces).
 * Exemple : spadestination.fr/epilation-definitive-beautiran/ (avec /v5/ devant tant que la V5 est une maquette).
 * Une fois le site en ligne, ne plus les changer : Google les a retenues (sinon, prévoir une redirection).
 */
const adresses: Record<string, string> = {
  "soin-de-saison": "soin-de-saison-beautiran",
  visage: "soins-visage-bio-beautiran",
  "head-spa": "head-spa-japonais-beautiran",
  rituels: "rituels-du-monde-beautiran",
  massages: "massages-beautiran",
  "hammam-sauna": "hammam-sauna-japonais-beautiran",
  "enfants-ados": "soins-enfants-ados-beautiran",
  "epilation-definitive": "epilation-definitive-beautiran",
  minceur: "minceur-maderotherapie-beautiran",
  "regard-maquillage": "regard-maquillage-beautiran",
  "mains-pieds": "soins-mains-pieds-beautiran",
  epilations: "epilation-cire-beautiran",
};
for (const d of destinations) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(adresses[d.slug] ?? "")) throw new Error(`V5 : adresse manquante ou invalide pour « ${d.slug} »`);
}
/** Le morceau d'adresse de la page d'une destination : « epilation-definitive-beautiran ». */
export const destinationPath = (d: Destination) => adresses[d.slug]!;
export const destinationUrl = (d: Destination) => `/v5/${destinationPath(d)}/`;
/**
 * Mise en ligne : passer à `true` quand la V5 devient le site. Ses pages deviennent alors indexables
 * par Google (sinon, `noindex` comme toutes les maquettes).
 */
export const enLigne = false;

/** Les pages de la V5, pour le plan du site (sitemap.xml), de la plus importante à la moins importante. */
export const pagesV5 = () => [
  "/v5/",
  "/v5/reserver/",
  ...destinations.map(destinationUrl),
  "/v5/offrir/",
  "/v5/quiz/",
  "/v5/institut/",
  "/v5/boutique/",
  "/v5/contact/",
  "/v5/mentions-legales/",
];

export const soinUrl = (soin: Soin) =>`${destinationUrl(destinationOf(soin))}#soin-${soin.key}`;

/** Prix « à partir de » d'une destination. */
export const fromPrice = (d: Destination) => Math.min(...d.soins.map((s) => s.price));

/** Durées d'une destination : « 30 min à 1 h 45 ». */
export function durationRange(d: Destination): string | undefined {
  const minutes = d.soins.map((s) => s.minutes).filter((m) => m !== undefined);
  if (minutes.length === 0) return undefined;
  const [min, max] = [Math.min(...minutes), Math.max(...minutes)];
  return min === max ? shortDuration(min) : `${shortDuration(min)} à ${shortDuration(max)}`;
}

/** 30 → « 30 min », 90 → « 1 h 30 », 60 → « 1 h ». */
export function shortDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
}

/** « 1 h · 75 € » ou « 10 € » (sans durée). */
export function durationPrice(soin: Soin): string {
  return [soin.minutes && shortDuration(soin.minutes), soin.priceLabel].filter(Boolean).join(" · ");
}

/** "Polynésie" → ["P","O","L",…] pour l'effet « tableau à palettes ». */
export const flapLetters = (text: string) => [...text.toUpperCase()];

// ---------------------------------------------------------------- accueil et pages

/** Les grandes entrées du site, comme sur Kalendes (accueil et menu). */
export const sections = [
  { href: "/v5/reserver/", label: "Réserver un soin", text: "Choisissez votre soin, puis votre date.", icon: "calendar", image: "massage-dos-beautiran" },
  { href: "/v5/offrir/", label: "Offrir un soin", text: "La carte cadeau, à offrir en quelques minutes.", icon: "gift", image: "cabine-soin-corps-beautiran" },
  { href: "/v5/boutique/", label: "Nos produits", text: "La boutique en ligne, à retirer à l'institut.", icon: "leaf", image: "boutique-cosmetiques-bio-beautiran" },
  { href: "/v5/institut/", label: "L'institut", text: "Marine, le lieu, et ce qui nous tient à cœur.", icon: "heart", image: "accueil-institut-destination-spa-beautiran" },
  { href: "/v5/quiz/", label: "Quel soin pour vous ?", text: "Trouvez votre soin en 1 minute.", icon: "sparkles", image: "cabine-soin-visage-beautiran" },
] as const;

/** Trois soins mis en avant sur l'accueil, en cartes d'embarquement. */
export const highlights = ["120-50", "150-200", "150-100"].map(byKey);

const moisFr = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

/**
 * Les soins de saison et leurs dates, lues dans la ligne « `SAISON` Disponible … » de content.ts
 * (« jusqu'au 20 mars 2027 », « du 1er janvier au 20 mars 2027 »). Dates au format AAAA-MM-JJ.
 * L'accueil montre celui qui est disponible le jour de la visite, sinon le prochain.
 */
export const soinsDeSaison = ["50-50", "50-100"].map(byKey).map((soin) => {
  const line = soin.description?.find((d) => d.includes("`SAISON`")) ?? "";
  const found = [...line.matchAll(new RegExp(`(\\d{1,2})(?:er)?\\s+(${moisFr.join("|")})(?:\\s+(\\d{4}))?`, "g"))];
  const lastYear = found.at(-1)?.[3];
  const dates = found.map(([, day, month, year]) => {
    const m = String(moisFr.indexOf(month!) + 1).padStart(2, "0");
    return `${year ?? lastYear}-${m}-${day!.padStart(2, "0")}`;
  });
  if (dates.length === 0 || !lastYear) throw new Error(`V5 : dates du soin de saison ${soin.key} illisibles : « ${line} »`);
  return {
    soin,
    from: dates.length > 1 ? dates[0]! : undefined,
    until: dates.at(-1)!,
    /** « Disponible jusqu'au 20 mars 2027. Places limitées. » */
    availability: line.replace(/`SAISON`\s*/, ""),
  };
});

/**
 * Idées de cadeaux (page Offrir) : quatre cartes côte à côte, comme les affiches d'un
 * cinéma. Chacune passe au soin suivant de sa liste, à tour de rôle.
 * Aucun soin n'apparaît dans deux listes.
 */
export const giftIdeas = [
  { type: "Soin du corps", soins: ["150-200", "150-100", "150-150", "150-250", "150-260"].map(byKey) },
  {
    type: "Massage",
    // 250-100 : Ma mini-escale bien-être (enfants et ados)
    soins: ["200-100", "200-150", "200-350", "200-300", "200-250", "250-100", "200-200"].map(byKey),
  },
  {
    type: "Soin du visage",
    // 250-250 : Soin visage bio-actif purifiant (enfants et ados)
    soins: ["100-50", "100-225", "100-410", "250-250", "100-420", "100-430"].map(byKey),
  },
  { type: "Head Spa & tête", soins: ["120-50", "200-400"].map(byKey) },
];

/**
 * Soins trop proches pour être affichés en même temps sur la page Offrir : deux soins du
 * même thème ne se montrent jamais ensemble (la carte passe alors au soin suivant).
 */
export const giftThemes: Record<string, string> = {
  "150-200": "polynesie", // Croisière bien-être en Polynésie
  "200-150": "polynesie", // Modelage Polynésien
  "150-250": "amazonie", // Rite holistic en Amazonie
  "200-300": "amazonie", // Modelage Holistic au bambou
  "150-150": "afrique", // Rituel Sabi Sabi en terre d'Afrique
  "200-250": "afrique", // Modelage Africain
  "150-100": "orient", // Rite du hammam
  "200-200": "orient", // Modelage Oriental
};

export const valeurs = [
  { title: "Écoute", text: "Un moment pensé pour vous." },
  { title: "Douceur", text: "Des gestes qui invitent à ralentir." },
  { title: "Bienveillance", text: "Un espace où vous pouvez simplement être vous-même." },
  { title: "Déconnexion", text: "Quelques heures loin du quotidien." },
];

// ---------------------------------------------------------------- avis

export type ReviewSource = "google" | "kalendes";

/** Notes publiées, relevées le 31 décembre 2026. */
export const notes: { source: ReviewSource; name: string; note: number; count: number; url: string }[] = [
  { source: "google", name: "Google", note: 4.9, count: 100, url: maps.reviews },
  { source: "kalendes", name: "Kalendes", note: 4.8, count: 13, url: KALENDES_PUBLIC_URL },
];

/**
 * Extraits d'avis (relevés le 6 décembre 2026), les mots clés en **gras**.
 * Google affiche le nom de l'auteur (repris ici en prénom + initiale) ;
 * Kalendes ne publie pas de nom, seulement « avis vérifié ».
 */
export const avis: { source: ReviewSource; author?: string; stars: number; text: string; date: string }[] = [
  {
    source: "google",
    author: "Josyane",
    stars: 5,
    text: "L'accueil est vraiment **exceptionnel** : beaucoup de **gentillesse**, de **bienveillance** et surtout un véritable **côté humain** qui fait toute la différence. On s'y sent tout de suite à l'aise. Je **recommande les yeux fermés** !",
    date: "novembre 2026",
  },
  {
    source: "kalendes",
    stars: 5,
    text: "Tout est fait pour se sentir bien : les brumes, les **lumières douces**, la **table de massage chauffée**, le calme et la **douceur de Marine**. […] Le seul moment désagréable, c'est quand Marine dit « le soin est terminé » !",
    date: "octobre 2026",
  },
  {
    source: "google",
    author: "Christine L.",
    stars: 5,
    text: "Marine est **très professionnelle et de bons conseils**. J'ai choisi un soin du visage Absolu Lift, une séance particulièrement **relaxante** que je compte renouveler. **Un lâcher-prise** de près d'une heure, **un vrai bonheur** !",
    date: "juin 2026",
  },
  {
    source: "kalendes",
    stars: 5,
    text: "Dès mon arrivée, l'ambiance est apaisante, **on se sent tout de suite dans une bulle**. Marine est **douce, à l'écoute**, et prend le temps de poser des questions avant le soin. […] **Une vraie parenthèse pour soi**, je reviendrai c'est sûr.",
    date: "avril 2026",
  },
  {
    source: "google",
    author: "Ced C.",
    stars: 5,
    text: "**Prestation impeccable** du début à la fin ! Un **massage de grande qualité**, réalisé avec professionnalisme. **Très à l'écoute**, attentive aux besoins, elle sait mettre à l'aise. Je **recommande vivement**.",
    date: "novembre 2026",
  },
  {
    source: "kalendes",
    stars: 5,
    text: "**Un moment très reposant**, dans un lieu calme, avec une petite musique relaxante, **un ciel étoilé**, des lumières douces, et **Marine toujours à l'écoute**.",
    date: "août 2026",
  },
  {
    source: "google",
    author: "Fanny B.",
    stars: 5,
    text: "« Ma mini escale bien-être » de 30 minutes pour mon fils : **au top** ! Il s'est assoupi, **détendu**, et a profité de l'instant. Comme d'habitude, **il est parti heureux** de son soin.",
    date: "juin 2026",
  },
  {
    source: "kalendes",
    stars: 5,
    text: "De **très bons produits**, de **très bons conseils**, des **prestations remarquables**, Marine est très professionnelle. Merci.",
    date: "août 2026",
  },
];

// ---------------------------------------------------------------- boutique

/**
 * Les trois marques principales de l'institut (Marine, 7 décembre 2026 : Misencil, Pur Eden et Biodance
 * restent sur la boutique Kalendes mais ne sont pas présentées ici). Pas de lien vers les sites des marques :
 * la cliente achète à l'institut. Les photos ont toutes la même taille à l'affichage (carrées).
 * Histoires rédigées d'après les sites des marques (pour vérifier) :
 *   estime-et-sens.fr/la-marque/ · equatoriaspa.fr/creatrice-marie-francoise-tessier/,
 *   /fabrication-francaise/, /entreprise-familiale-independante/ · 1944.paris/qui-sommes-nous/
 * Photos : visuels des marques (images/MARQ_*), validés par Marine pour l'instant (14/12/2026).
 */
export const marques = [
  {
    name: "Estime & Sens",
    image: "estime-et-sens-soins-visage-bio",
    imageAlt: "La gamme de soins du visage bio Estime & Sens",
    tagline: "Le soin bio du visage, né en Bretagne",
    story: [
      "Estime & Sens naît en 2009 de l'envie de Yann Maurel-Loré, esthéticien de formation, et de son épouse Nathalie : prendre soin des autres avec des cosmétiques bio haut de gamme, au prix le plus juste.",
      "Les soins sont fabriqués dans deux laboratoires en Bretagne, à partir d'actifs en majorité cultivés en France. Ils sont certifiés bio (Cosmos Organic, Cosmébio), avec au moins 95 % d'ingrédients d'origine naturelle, dans des pots recyclés et rechargeables.",
      "C'est la marque des soins du visage de l'institut : Marine vous conseille la routine adaptée à votre peau, à emporter chez vous.",
    ],
  },
  {
    name: "Equatoria",
    image: "MARQ_equatoria",
    imageAlt: "Les coffrets des Nectars Equatoria",
    tagline: "Les rituels de beauté du monde",
    story: [
      "Equatoria est créée en 2006 par Marie-Françoise Tessier, qui imagine elle-même toutes les formules. Sa première inspiration : l'Indonésie. Depuis, la marque propose un voyage sensoriel au cœur des rituels ancestraux de beauté, de la Polynésie à l'Amazonie, du Japon aux Mille et une nuits.",
      "Entreprise familiale et indépendante, elle fabrique ses soins dans ses laboratoires en Normandie et en Seine-et-Marne, avec en moyenne plus de 93 % d'ingrédients d'origine naturelle.",
      "Ce sont les senteurs des rituels du monde de l'institut, à retrouver chez vous : huiles sèches, gels douche, gommages et les fameux Nectars.",
    ],
  },
  {
    name: "1944 Paris",
    image: "MARQ_1944_paris",
    imageAlt: "Des sticks de maquillage 1944 Paris",
    tagline: "Le maquillage vegan, libre et belle",
    story: [
      "1944, c'est l'année où les Françaises ont obtenu le droit de vote : un symbole de liberté et d'émancipation. La maison de maquillage française, familiale et indépendante, est fondée en 2017 par la famille Delrieu, avec une ambition : que chaque femme se sente aussi libre que belle.",
      "Ses produits sont vegan et non testés sur les animaux.",
      "Marine l'utilise pour les mises en beauté et les poses de vernis semi-permanent de l'institut. Son maquillage, pour le teint, les yeux et les lèvres, est à retrouver dans la boutique.",
    ],
  },
];

/** Ce que l'on trouve sur chaque réseau. */
const reseaux = [
  { id: "facebook", name: "Facebook", text: "Les actualités, les offres et les informations pratiques." },
  { id: "instagram", name: "Instagram", text: "L'atmosphère de l'institut, les soins, les nouveautés." },
  { id: "tiktok", name: "TikTok", text: "Des vidéos courtes : soins, détente, découvertes." },
] as const;

/** Lien de chaque réseau, lu dans content.ts (infos.contacts.socials). */
export const socialLinks = reseaux.flatMap((r) => {
  const url = contact.socials[r.id];
  return url ? [{ ...r, url }] : [];
});

// ---------------------------------------------------------------- quiz
// D'après le document de Marine « Quiz : quel soin est fait pour vous ? » (décembre 2026), avec ces ajustements :
// - « Offrir un soin » est un choix de la question 1, et le cadeau suit les parcours détente, peau ou corps
//   (questions tournées vers la personne qui le recevra, sans question sur le temps : elle choisira son créneau) ;
// - « Partager un moment » mène directement au hammam privatisable (seul soin à plusieurs sur Kalendes) ;
// - le Soin Human (« je suis un homme ») ne remplace que les soins du visage : massages, rituels, sauna sont mixtes ;
// - l'âge de l'enfant est demandé dans la question 5 (dès 6 ans / dès 12 ans) ;
// - « Un soin court et efficace » dispense de la question sur le temps.
// Q4 (le temps) change seulement l'ordre des deux soins ; Q5 (enceinte, homme, enfant) passe avant le tableau.
// Réponses de Marine du 31 décembre 2026 :
// - le quiz reste sur le bien-être (pas d'épilation, de regard ni de mains et pieds) ;
// - les soins de saison sont mis en avant quand ils correspondent aux réponses, pendant leurs dates (saisonQuiz) ;
// - pas de soin minceur ni de soin de saison en cadeau (pas de choix « se sentir mieux dans son corps » pour offrir) ;
// - « Des imperfections » pour la peau : Soin Bio Expert, Soin drainant TLB, voire Dermo Soin Perfecteur ;
// - le temps : après les soins qui tiennent dans le temps choisi, plutôt un soin un peu plus long qu'un très long ;
// - pas de question sur le budget ni sur les contre-indications (elles sont dans la description des soins),
//   et pas de sixième question (la pression du massage) : cinq, c'est déjà beaucoup.

export type QuizAnswer = "envie" | "plaisir" | "besoin" | "ambiance" | "temps" | "precision";
export type QuizAnswers = Partial<Record<QuizAnswer, string>>;

/** L'ordre des réponses dans le lien d'un résultat (#r=…) et dans la clé des résultats. */
export const quizAnswerOrder: QuizAnswer[] = ["envie", "plaisir", "besoin", "ambiance", "temps", "precision"];

export interface QuizQuestion {
  /** Nom de la réponse. Plusieurs questions partagent un id quand leurs conditions s'excluent. */
  id: QuizAnswer;
  title: string;
  /** La question n'est posée que si les réponses précédentes correspondent (toutes les clés). */
  when?: Partial<Record<QuizAnswer, string[]>>;
  options: { value: string; label: string; hint?: string }[];
}

const ambianceVoyage: QuizQuestion["options"] = [
  { value: "evasion", label: "Évasion et voyage", hint: "Les rituels et modelages du monde" },
  { value: "douceur", label: "Douceur et simplicité", hint: "Un soin enveloppant, sans détour" },
  { value: "chaleur", label: "Chaleur et lâcher-prise", hint: "Hammam, sauna, bambous chauds" },
];

const temps: QuizQuestion["options"] = [
  { value: "court", label: "Moins de 45 minutes" },
  { value: "heure", label: "Environ 1 heure" },
  { value: "long", label: "1 h 30 ou plus", hint: "Une vraie parenthèse" },
];

const pourSoi = ["detente", "peau", "corps"];
const pourOffrir = (plaisir: string) => ({ envie: ["offrir"], plaisir: [plaisir] });

/**
 * Les questions 2 et 3 de chaque parcours, pour soi (« vous ») et, si `gift` est donné, pour offrir
 * (« lui », « sa peau »).
 */
function parcours(
  branch: string,
  self: { besoin: string; ambiance: string },
  gift: { besoin: string; ambiance: string; besoins: QuizQuestion["options"] } | undefined,
  besoin: QuizQuestion["options"],
  ambiance: QuizQuestion["options"],
): QuizQuestion[] {
  return [
    { id: "besoin", title: self.besoin, when: { envie: [branch] }, options: besoin },
    ...(gift ? [{ id: "besoin" as const, title: gift.besoin, when: pourOffrir(branch), options: gift.besoins }] : []),
    { id: "ambiance", title: self.ambiance, when: { envie: [branch] }, options: ambiance },
    ...(gift ? [{ id: "ambiance" as const, title: gift.ambiance, when: pourOffrir(branch), options: ambiance }] : []),
  ];
}

const besoinDetente: QuizQuestion["options"] = [
  { value: "stress", label: "Le stress et la charge mentale" },
  { value: "tensions", label: "Les tensions", hint: "Nuque, épaules, dos" },
  { value: "fatigue", label: "La fatigue", hint: "Le besoin de couper avec le quotidien" },
];

// Les besoins de la catégorie « Soins visage » de Kalendes, et les imperfections (Marine, 31/12/2026).
const besoinPeau: QuizQuestion["options"] = [
  { value: "fermete", label: "Rides et fermeté", hint: "Traits relâchés, signes de l'âge" },
  { value: "eclat", label: "Teint terne", hint: "Fatigué, en manque d'éclat" },
  { value: "taches", label: "Taches et grain de peau", hint: "Pour une peau plus lisse et unifiée" },
  { value: "apaise", label: "Hydratation et apaisement", hint: "Peau sèche, sensible ou réactive" },
  { value: "imperfections", label: "Des imperfections", hint: "Boutons, points noirs, pores dilatés" },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: "envie",
    title: "De quoi avez-vous envie aujourd'hui ?",
    options: [
      { value: "detente", label: "Me détendre et souffler" },
      { value: "peau", label: "Prendre soin de ma peau" },
      { value: "corps", label: "Me sentir mieux dans mon corps" },
      { value: "partage", label: "Partager un moment", hint: "À deux ou à trois" },
      { value: "offrir", label: "Offrir un soin", hint: "Une carte cadeau" },
    ],
  },
  {
    id: "plaisir",
    title: "Qu'est-ce qui lui ferait plaisir ?",
    when: { envie: ["offrir"] },
    options: [
      { value: "detente", label: "Se détendre et souffler" },
      { value: "peau", label: "Prendre soin de sa peau" },
      // Pas de « se sentir mieux dans son corps » : ce parcours mène aux soins minceur, et un soin minceur
      // ne doit pas être imposé à la personne qui reçoit le cadeau (Marine, 31/12/2026).
    ],
  },

  // Parcours A : détente
  ...parcours(
    "detente",
    { besoin: "Qu'est-ce qui pèse le plus en ce moment ?", ambiance: "Quelle ambiance vous attire ?" },
    {
      besoin: "Qu'est-ce qui lui pèse le plus en ce moment ?",
      ambiance: "Quelle ambiance lui plairait ?",
      besoins: besoinDetente,
    },
    besoinDetente,
    ambianceVoyage,
  ),

  // Parcours B : la peau
  ...parcours(
    "peau",
    { besoin: "Comment décririez-vous votre peau en ce moment ?", ambiance: "Qu'attendez-vous de ce soin ?" },
    // Les imperfections aussi pour un cadeau : le Soin Bio Expert ne les cite pas en particulier (Marine, 31/12/2026).
    { besoin: "Comment décririez-vous sa peau ?", ambiance: "Qu'aimeriez-vous lui offrir ?", besoins: besoinPeau },
    besoinPeau,
    [
      { value: "resultat", label: "Un résultat visible" },
      { value: "relaxation", label: "Un vrai moment de relaxation" },
      { value: "court", label: "Un soin court et efficace", hint: "45 minutes au plus" },
    ],
  ),

  // Parcours C : le corps (pour soi seulement)
  ...parcours(
    "corps",
    { besoin: "Quel est votre besoin principal ?", ambiance: "Quelle approche préférez-vous ?" },
    undefined,
    [
      { value: "jambes", label: "Des jambes lourdes", hint: "De la rétention d'eau" },
      { value: "remodeler", label: "Remodeler le ventre ou les jambes" },
      { value: "detox", label: "Me détoxifier", hint: "Retrouver de l'énergie" },
    ],
    [
      { value: "modelage", label: "Un modelage", hint: "Un travail manuel" },
      { value: "chaleur", label: "De la chaleur", hint: "Sauna, hammam" },
      { value: "seances", label: "Un accompagnement sur plusieurs séances" },
    ],
  ),

  // Question 4 : pas pour un cadeau, ni après « un soin court et efficace », ni pour le hammam à partager.
  {
    id: "temps",
    title: "De quel temps disposez-vous ?",
    when: { envie: pourSoi, ambiance: ["evasion", "douceur", "chaleur", "resultat", "relaxation", "modelage", "seances"] },
    options: temps,
  },

  // Question 5
  {
    id: "precision",
    title: "Une précision qui compte ?",
    when: { envie: pourSoi },
    options: [
      { value: "aucune", label: "Non, aucune" },
      { value: "enceinte", label: "Je suis enceinte" },
      { value: "homme", label: "Je suis un homme" },
      { value: "enfant", label: "C'est pour un enfant", hint: "De 6 à 11 ans" },
      { value: "ado", label: "C'est pour un adolescent", hint: "12 ans ou plus" },
    ],
  },
  {
    id: "precision",
    title: "Une précision qui compte ?",
    when: { envie: ["partage"] },
    options: [
      { value: "aucune", label: "Non, aucune" },
      { value: "enceinte", label: "L'une de nous est enceinte" },
    ],
  },
  {
    id: "precision",
    title: "Une précision sur la personne qui le recevra ?",
    when: { envie: ["offrir"] },
    options: [
      { value: "aucune", label: "Non, aucune" },
      { value: "enceinte", label: "Elle est enceinte" },
      { value: "homme", label: "C'est un homme" },
      { value: "enfant", label: "C'est un enfant", hint: "De 6 à 11 ans" },
      { value: "ado", label: "C'est un adolescent", hint: "12 ans ou plus" },
    ],
  },
];

const cure = "Ces soins donnent le meilleur d'eux-mêmes en cure : le nombre de séances se décide ensemble, à l'institut.";
const abonnementSauna =
  "Le sauna japonais existe aussi en abonnement de 12 séances, dont 2 offertes : renseignez-vous à l'institut.";
const eclatCourt = "Le Rituel Éclat Coréen, en 30 minutes, apporte un coup d'éclat.";

/**
 * Le tableau du document, revu avec les retours de Marine : pour « besoin / ambiance », trois soins (le principal,
 * puis deux autres possibilités) ; `long` : les soins si la personne a 1 h 30 ou plus (rituels corps en priorité) ;
 * pour « environ 1 heure », chaque rituel de plus d'1 h devient son modelage, sauf le Rite du Hammam en détox
 * ou en chaleur ; `fixe` : l'ordre ne change pas avec la durée.
 * - Chaleur : la Célébration Japonaise (enveloppement au beurre de karité chauffé, apprécié des hommes comme des femmes) ;
 * - Stress et évasion : le Modelage Oriental, qui commence par les jambes (tous les autres par le dos), ce qui laisse
 *   à l'esprit le temps de se relâcher ; plus appuyé que le polynésien, moins enveloppant (Marine, 31/12/2026) ;
 * - Tensions (nuque, épaules, dos) : d'abord les soins du dos (Escale bien-être, Célébration Japonaise) et les
 *   massages appuyés (bambou) ; en douceur, les soins doux (Head Spa, polynésien) ;
 * - Peau : les besoins et les soins de la catégorie « Soins visage » de Kalendes, et les imperfections ;
 * - Corps : pas de bilan minceur ; Soin Jambes Légères pour les jambes lourdes ; Madérothérapie et
 *   Bioslimming Active Wrap en priorité pour remodeler ; détox et modelage : D-TOX puis Rite du Hammam ;
 * - « Abonnement sauna 12 séances » et « Passeport » : cités dans une note (ils ne se réservent pas en ligne).
 */
const quizTable: Record<
  string,
  { soins: string[]; long?: string[]; fixe?: boolean; note?: string; /** Ajouter eclatCourt à la note. */ coreen?: boolean }
> = {
  // A : détente
  "stress/evasion": { soins: ["200-100", "120-50", "200-200"], long: ["150-150", "200-100", "120-50"] },
  "stress/douceur": { soins: ["120-50", "200-150", "200-350"], long: ["150-200", "120-50", "200-100"] },
  "stress/chaleur": { soins: ["150-270", "150-260", "150-100"], long: ["150-100", "150-270", "150-260"] },
  "tensions/evasion": { soins: ["150-260", "200-350", "200-300"], long: ["150-250", "150-260", "200-100"] },
  "tensions/douceur": { soins: ["200-350", "120-50", "200-150"], long: ["150-200", "200-350", "120-50"] },
  "tensions/chaleur": { soins: ["150-260", "200-300", "150-270"], long: ["150-250", "150-260", "150-100"] },
  "fatigue/evasion": { soins: ["150-200", "150-250", "150-150"] },
  "fatigue/douceur": { soins: ["200-150", "200-400", "120-50"], long: ["150-200", "120-50", "200-400"] },
  "fatigue/chaleur": { soins: ["150-100", "150-260", "150-270"] },
  // B : la peau (« court » : la réponse à la question 3 tient lieu de durée)
  "fermete/resultat": { soins: ["100-420", "100-225", "100-50"] },
  "fermete/relaxation": { soins: ["100-50", "100-225", "100-420"] },
  "fermete/court": {
    soins: ["100-225", "100-480", "100-440"],
    note: "Les soins rides et fermeté demandent un peu de temps : le plus court dure 1 h.",
    coreen: true,
  },
  "eclat/resultat": { soins: ["100-440", "100-480", "100-430"] },
  "eclat/relaxation": { soins: ["100-440", "100-50", "100-480"] },
  "eclat/court": { soins: ["100-480", "100-440", "200-400"] },
  "taches/resultat": { soins: ["100-430", "100-470", "100-440"] },
  "taches/relaxation": { soins: ["100-430", "100-470", "100-50"] },
  "taches/court": { soins: ["100-470", "100-480", "100-430"] },
  "apaise/resultat": { soins: ["100-410", "100-480", "100-440"] },
  "apaise/relaxation": { soins: ["100-410", "200-400", "100-50"] },
  "apaise/court": {
    soins: ["100-410", "100-480", "200-400"],
    note: "Le soin hydratation et apaisement dure 1 h 15.",
    coreen: true,
  },
  // Imperfections : Soin Bio Expert, Soin drainant TLB, voire Dermo Soin Perfecteur (Marine, 31/12/2026).
  "imperfections/resultat": { soins: ["100-410", "100-440", "100-430"] },
  "imperfections/relaxation": { soins: ["100-410", "100-440", "100-430"] },
  "imperfections/court": { soins: ["100-440", "100-410", "100-430"] },
  // C : le corps
  "jambes/modelage": { soins: ["220-250", "220-300", "220-200"], fixe: true },
  "jambes/chaleur": { soins: ["220-200", "220-250", "220-300"], fixe: true },
  "jambes/seances": { soins: ["220-250", "220-200", "220-300"], fixe: true, note: cure },
  "remodeler/modelage": { soins: ["220-150", "220-200", "220-300"], fixe: true },
  "remodeler/chaleur": { soins: ["220-200", "220-150", "150-270"], fixe: true },
  "remodeler/seances": { soins: ["220-150", "220-200", "220-250"], fixe: true, note: cure },
  "detox/modelage": { soins: ["220-300", "150-100", "200-100"], fixe: true },
  "detox/chaleur": { soins: ["150-100", "150-270", "150-300"], note: abonnementSauna },
  "detox/seances": { soins: ["220-300", "150-270", "150-100"], note: abonnementSauna },
};

/** Ce qui pèse, ce que l'on décrit, ce dont on a besoin : la fin de la phrase d'explication. */
const quizMotifs: Record<string, string> = {
  stress: "le stress et la charge mentale",
  tensions: "les tensions, dans la nuque, les épaules ou le dos,",
  fatigue: "la fatigue",
  fermete: "des rides et un manque de fermeté",
  eclat: "un teint terne, en manque d'éclat",
  taches: "des taches et un grain de peau irrégulier",
  apaise: "une peau qui a besoin d'hydratation et d'apaisement",
  imperfections: "une peau à imperfections",
  jambes: "jambes légères",
  remodeler: "remodelage",
  detox: "détox et d'énergie",
};

/** La phrase d'explication, selon le parcours et la réponse à la question 2. */
function quizReason(branch: string, besoin: string, gift: boolean): string {
  const motif = quizMotifs[besoin]!;
  const pluriel = besoin === "stress" || besoin === "tensions";
  if (branch === "detente") {
    return gift
      ? `Vous nous dites que ${motif} ${pluriel ? "pèsent" : "pèse"} sur la personne à qui vous l'offrez. Ce soin lui offrira une vraie parenthèse.`
      : `Vous cherchez à vous détendre, et vos réponses nous disent que ${motif} ${pluriel ? "pèsent" : "pèse"} le plus en ce moment. Ce soin a été pensé pour vous offrir une vraie parenthèse.`;
  }
  if (branch === "peau") {
    return `${gift ? "Sa" : "Votre"} peau mérite une attention particulière. Ce soin répond à ce que vous nous décrivez : ${motif}.`;
  }
  return gift
    ? `Un soin pour se sentir mieux dans son corps, qui répond à un besoin de ${motif}.`
    : `Vous souhaitez vous sentir mieux dans votre corps. Ce soin répond à votre besoin de ${motif}.`;
}

export interface QuizRecommendation {
  title: string;
  /** Un à trois soins : le principal, puis d'autres possibilités. */
  soins: Soin[];
  reason: string;
  notes: string[];
  /** Pour offrir : les boutons mènent à la carte cadeau. */
  gift: boolean;
  /**
   * Soins de saison qui correspondent aux réponses, par ordre de préférence. La page garde le premier qui est
   * disponible le jour de la visite et le met en avant (voir saisonQuiz et quiz.astro).
   */
  saison: string[];
}

const minutesOf = (key: string) => byKey(key).minutes ?? 0;

/**
 * Question 4 : les soins restent, seul l'ordre change (à égalité, le soin principal reste devant).
 * Après les soins qui tiennent dans le temps choisi, plutôt un soin un peu plus long qu'un plus court
 * (Marine, 31/12/2026) : pour « environ 1 heure », les soins de 45 min à 1 h 15, puis les plus longs, puis les plus courts.
 */
function orderByTime(keys: string[], time: string | undefined): string[] {
  const rang: Record<string, (minutes: number) => number> = {
    court: (m) => m,
    heure: (m) => (m >= 45 && m <= 75 ? 0 : m > 75 ? m : 1000 - m),
    long: (m) => -m,
  };
  const by = time ? rang[time] : undefined;
  return by ? [...keys].sort((a, b) => by(minutesOf(a)) - by(minutesOf(b))) : keys;
}

/**
 * Moins de 45 minutes, parcours détente : un soin court qui va avec les réponses, s'il n'y en a pas déjà un.
 * Chaleur : le sauna japonais ; tensions ou évasion : l'Escale bien-être (le dos) ; sinon le massage indien du visage.
 */
function soinCourt(besoin: string | undefined, ambiance: string | undefined): string {
  if (ambiance === "chaleur") return "150-270";
  if (besoin === "tensions" || ambiance === "evasion") return "200-350";
  return "200-400";
}

/**
 * Soins que Kalendes ne propose pas en carte cadeau (relevé du 31 décembre 2026) : le quiz ne les suggère pas pour
 * offrir. Les soins minceur ne s'offrent pas, par choix de Marine ; le sauna enfants et le rituel coréen : à voir.
 */
const nonOffrables = new Set(["220-150", "220-200", "220-250", "250-300", "100-480"]);

/**
 * Soins de saison dans le quiz (Marine, 31/12/2026) : parcours détente, pour soi, quand l'ambiance (ou le besoin)
 * choisie leur correspond. Ils ne sont proposés que pendant leurs dates (soinsDeSaison, vérifiées le jour de la
 * visite). Pas pour un cadeau : les soins de saison ne sont pas proposés en carte cadeau (Marine, 31/12/2026).
 * Un nouveau soin de saison doit être ajouté ici (et à soinsDeSaison) pour entrer dans le quiz.
 */
const saisonQuiz: Record<string, { ambiances: string[]; besoins: string[] }> = {
  // Escale Chocolat Chaud : enveloppement auto-chauffant et huile au chocolat noir chauffée ; le dos.
  "50-50": { ambiances: ["chaleur"], besoins: ["tensions"] },
  // Massage Créole : nectar créole (coco, vanille), mains et coquillages chauds ; le dos et l'arrière des jambes.
  "50-100": { ambiances: ["evasion", "chaleur"], besoins: ["tensions"] },
};

/** Les soins de saison qui correspondent aux réponses : d'abord par l'ambiance, puis par le besoin. */
function saisonPour(besoin: string | undefined, ambiance: string | undefined): string[] {
  const entries = Object.entries(saisonQuiz);
  const parAmbiance = entries.filter(([, s]) => s.ambiances.includes(ambiance ?? "")).map(([key]) => key);
  const parBesoin = entries.filter(([, s]) => s.besoins.includes(besoin ?? "")).map(([key]) => key);
  return [...new Set([...parAmbiance, ...parBesoin])];
}

/** Le modelage d'1 h qui correspond à chaque rituel corps d'1 h 45 (même voyage). */
const modelageDuRituel: Record<string, string> = {
  "150-200": "200-150", // Croisière en Polynésie → Modelage Polynésien
  "150-250": "200-300", // Rite Holistic en Amazonie → Modelage Holistic au Bambou
  "150-150": "200-250", // Rituel Sabi Sabi → Modelage Africain
  "150-100": "200-200", // Rite du Hammam → Modelage Oriental
};

/** Le résultat du quiz pour des réponses complètes. */
export function quizRecommend(a: QuizAnswers): QuizRecommendation {
  const gift = a.envie === "offrir";
  const branch = gift ? a.plaisir! : a.envie!;
  // Question 4. Après « un soin court et efficace », elle n'est pas posée : le tableau en tient compte.
  const time = a.temps;
  const notes: string[] = [];
  let title = gift ? "Voici le soin que nous vous suggérons d'offrir" : "Voici le soin qui vous correspond";
  let keys: string[];
  let reason: string;
  let fixe = false;
  let rowNote: string | undefined;
  let saison: string[] = [];

  if (a.precision === "enceinte") {
    // Question 5 avant tout : jamais de sauna, hammam, Célébration Japonaise, madérothérapie,
    // photorajeunissement ni épilation définitive.
    keys = ["100-450", "200-400"];
    fixe = true;
    reason =
      "Pendant la grossesse, certains soins sont à éviter. La Pause Sérénité a été pensée pour les futures mamans, à partir du 4ᵉ mois.";
    notes.push(
      gift || branch === "partage"
        ? "Contactez-nous pour connaître les autres soins adaptés à la grossesse."
        : "Contactez-nous pour connaître les autres soins adaptés à votre grossesse.",
    );
  } else if (a.precision === "enfant") {
    keys = ["250-100", "250-300"];
    reason = "Pour les plus jeunes, nous proposons des soins tout en douceur, pensés pour leur âge.";
    notes.push(
      "Nos soins sont adaptés à l'âge et à la peau de chacun : la Mini-escale dès 6 ans, le sauna japonais dès 8 ans, les autres soins enfants à partir de 12 ans.",
    );
  } else if (a.precision === "ado") {
    keys = branch === "peau" ? ["250-250", "250-150", "250-300"] : ["250-150", "250-300", "250-250"];
    reason = "Pour les adolescents, nous proposons des soins pensés pour leur âge et leur peau.";
    notes.push("Nos soins sont adaptés à l'âge et à la peau de chacun.");
  } else if (branch === "partage") {
    title = "Voici le moment que nous vous suggérons de partager";
    // Seul le hammam se partage (à deux ou à trois) : le sauna japonais et les autres soins sont individuels.
    keys = ["150-310"];
    reason = "Un moment partagé est toujours un beau cadeau. Le hammam se privatise pour vous, jusqu'à trois personnes.";
  } else {
    const row = quizTable[`${a.besoin}/${a.ambiance}`];
    if (!row) throw new Error(`V5 : pas de résultat de quiz pour ${a.besoin}/${a.ambiance}`);
    // 1 h 30 ou plus : les rituels corps passent devant.
    // Environ 1 heure, ou moins de 45 minutes (un soin un peu plus long plutôt qu'un rituel d'1 h 45) : le modelage
    // de chaque rituel. Pour la détox et la chaleur, le Rite du Hammam reste (1 heure) ou devient le hammam de 30 min.
    keys = (time === "long" && row.long) || row.soins;
    const garderHammam = a.besoin === "detox" || a.ambiance === "chaleur";
    if (time === "heure" || time === "court") {
      const hammam = time === "court" ? "150-300" : "150-100";
      keys = [...new Set(keys.map((k) => (garderHammam && k === "150-100" ? hammam : (modelageDuRituel[k] ?? k))))];
    }
    // Moins de 45 minutes, détente : un soin court en premier, s'il n'y en a pas déjà un.
    if (time === "court" && branch === "detente" && !keys.some((k) => minutesOf(k) <= 45)) {
      keys = [soinCourt(a.besoin, a.ambiance), ...keys].slice(0, 3);
    }
    fixe = row.fixe ?? false;
    reason = quizReason(branch, a.besoin!, gift);
    rowNote = row.note && (row.coreen ? `${row.note} ${eclatCourt}` : row.note);
    if (!gift && branch === "detente") saison = saisonPour(a.besoin, a.ambiance);
    // Soin du visage pour un homme : le Soin Human, le Head Spa et le massage du visage (les autres soins sont mixtes).
    if (a.precision === "homme" && branch === "peau") {
      keys = ["100-460", "120-50", "200-400"];
      reason = `${reason} Pour la peau des hommes, nous avons pensé le Soin Human.`;
    }
    if (gift && branch === "detente") {
      const passeport = byKey("200-50");
      notes.push(
        `Pour un cadeau plus généreux, le Passeport : 5 massages d'une heure au choix, valables un an (${passeport.priceLabel}).`,
      );
    }
  }

  // Pour offrir : seulement les soins que Kalendes propose en carte cadeau.
  if (gift) {
    keys = keys.filter((k) => !nonOffrables.has(k));
    if (keys.length === 0) throw new Error(`V5 : aucun soin à offrir pour ${quizPathKey(a)}`);
  }
  // La note du tableau ; la phrase sur le Rituel Éclat Coréen seulement s'il est proposé.
  if (rowNote) notes.unshift(keys.includes("100-480") ? rowNote : rowNote.replace(` ${eclatCourt}`, ""));

  if (branch === "peau" && a.precision !== "enceinte") {
    notes.unshift(
      gift
        ? "Lors de sa venue, un diagnostic de peau permet d'adapter le soin à ses besoins."
        : "Lors de votre venue, un diagnostic de peau permet d'adapter le soin à vos besoins.",
    );
  }

  return { title, soins: orderByTime(keys, fixe ? undefined : time).map(byKey), reason, notes, gift, saison };
}

/** Tous les parcours possibles (chaque suite de réponses complète), pour préparer les résultats. */
export function quizPaths(): QuizAnswers[] {
  const applicable = (q: QuizQuestion, a: QuizAnswers) =>
    !q.when || Object.entries(q.when).every(([key, values]) => values.includes(a[key as QuizAnswer] ?? ""));
  const walk = (a: QuizAnswers): QuizAnswers[] => {
    const next = quizQuestions.find((q) => !(q.id in a) && applicable(q, a));
    return next ? next.options.flatMap((o) => walk({ ...a, [next.id]: o.value })) : [a];
  };
  return walk({});
}

/** Clé d'un parcours, la même côté page et côté script. */
export const quizPathKey = (a: QuizAnswers) => quizAnswerOrder.map((id) => a[id] ?? "").join("|");

// Vérifie au build que chaque parcours a un résultat (et que les soins existent),
// et que les soins de saison du quiz ont leurs dates (soinsDeSaison).
quizPaths().forEach(quizRecommend);
for (const key of Object.keys(saisonQuiz)) {
  if (!soinsDeSaison.some((s) => s.soin.key === key)) throw new Error(`V5 : soin de saison ${key} absent de soinsDeSaison`);
}
