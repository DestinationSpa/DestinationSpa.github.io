// Maquette V5 « Départs » : les prestations regroupées en destinations, affichées comme
// un tableau des départs et des cartes d'embarquement, et le quiz « quel soin pour moi ».
//
// NOUVEAU CONTENU (à relire) : noms des destinations, phrases d'accroche, questions du quiz.
// Les durées, prix, descriptions et liens de réservation viennent toujours de content.ts.
import { KALENDES_PUBLIC_URL } from "../../kalendes";
import { allSoins, contact, maps, univers, type Soin } from "../../lib/site";

export interface Destination {
  slug: string;
  /** Ce que c'est, en clair : « Massages du monde ». */
  title: string;
  /** Mot court du tableau des départs (10 lettres maximum) : « MASSAGES ». */
  board: string;
  /** Porte d'embarquement : A, B, C… */
  gate: string;
  /** Une phrase, simple. */
  phrase: string;
  image: string;
  /** Textes de content.ts (descriptions des catégories). */
  intro: string[];
  soins: Soin[];
}

const byKey = (key: string) => {
  const soin = allSoins.find((s) => s.key === key);
  if (!soin) throw new Error(`V5 : prestation ${key} introuvable dans content.ts`);
  return soin;
};
const byCategory = (id: number) => univers.find((u) => u.id === id);

type Config = Omit<Destination, "soins" | "intro" | "gate"> & {
  /** Catégories entières de content.ts… */
  categories?: number[];
  /** …ou prestations choisies ("catégorie-prestation"). */
  keys?: string[];
  /** Prestations à retirer d'une catégorie (montrées dans une autre destination). */
  except?: string[];
};

const config: Config[] = [
  {
    slug: "massages",
    title: "Massages du monde",
    board: "MASSAGES",
    phrase: "Des modelages venus des quatre coins du monde, pour relâcher chaque tension.",
    image: "MODG_0",
    categories: [200],
    except: ["200-450", "200-500"],
  },
  {
    slug: "rituels",
    title: "Rituels du monde",
    board: "RITUELS",
    phrase: "Gommage, enveloppement et modelage : un soin complet du corps, aux senteurs d'ailleurs.",
    image: "MODG_polynesien",
    keys: ["150-100", "150-150", "150-200", "150-250", "150-260"],
  },
  {
    slug: "hammam-sauna",
    title: "Hammam & sauna japonais",
    board: "HAMMAM",
    phrase: "La vapeur parfumée du hammam ou la chaleur douce du sauna japonais, seul ou à deux.",
    image: "PRES_hammam",
    keys: ["150-300", "150-310", "150-270", "150-280", "200-450", "200-500"],
  },
  {
    slug: "visage",
    title: "Soins du visage bio",
    board: "VISAGE",
    phrase: "Des soins bio sur mesure, adaptés à votre peau, à chaque âge de la vie.",
    image: "absolu_lift",
    categories: [100],
  },
  {
    slug: "head-spa",
    title: "Head Spa japonais",
    board: "HEAD SPA",
    phrase: "Visage, cuir chevelu, infusion de plantes et vapeur : 1 h 30 pour tout relâcher.",
    image: "HEAD_0",
    categories: [120],
  },
  {
    slug: "soin-de-saison",
    title: "Le soin de saison",
    board: "SAISON",
    phrase: "Chaque saison, un soin nouveau, à découvrir avant qu'il ne change.",
    image: "SAIS_0",
    categories: [50],
  },
  {
    slug: "minceur",
    title: "Minceur",
    board: "MINCEUR",
    phrase: "Un accompagnement personnalisé, qui commence toujours par un bilan.",
    image: "SNMC_madero",
    categories: [220],
  },
  {
    slug: "regard-maquillage",
    title: "Regard & maquillage",
    board: "REGARD",
    phrase: "Cils, sourcils et mise en beauté, pour le quotidien comme pour les grands jours.",
    image: "BTRG_rehaussement",
    categories: [260, 270],
  },
  {
    slug: "mains-pieds",
    title: "Mains & pieds",
    board: "MAINS",
    phrase: "Soins des ongles, des mains et des pieds, et vernis semi-permanent.",
    image: "SOMP_0",
    categories: [280],
  },
  {
    slug: "enfants-ados",
    title: "Enfants & ados",
    board: "ENFANTS",
    phrase: "Des soins doux pour les peaux jeunes, dès 6 ans.",
    image: "SEEA_0",
    categories: [250],
  },
  {
    slug: "epilations",
    title: "Épilations",
    board: "ÉPILATION",
    phrase: "Des cires à la résine de pin et au beurre de karité, pour les peaux sensibles.",
    image: "EPIL_0",
    categories: [300],
  },
  {
    slug: "epilation-definitive",
    title: "Épilation définitive",
    board: "DÉFINITIVE",
    phrase: "La lumière pulsée (IPL), après un diagnostic et un test flash.",
    image: "IPL_0",
    categories: [310],
  },
];

const assigned = new Set<string>();

export const destinations: Destination[] = config.map(({ categories = [], keys = [], except = [], ...d }, i) => {
  const soins = [...categories.flatMap((id) => byCategory(id)?.soins ?? []), ...keys.map(byKey)].filter(
    (s) => !except.includes(s.key),
  );
  soins.forEach((s) => assigned.add(s.key));
  const intro = categories.flatMap((id) => byCategory(id)?.description ?? []);
  return { ...d, gate: String.fromCharCode(65 + i), soins, intro };
});

// Une catégorie ajoutée plus tard dans content.ts apparaît automatiquement comme une destination.
for (const u of univers) {
  const rest = u.soins.filter((s) => !assigned.has(s.key));
  if (rest.length === 0) continue;
  destinations.push({
    slug: u.slug,
    title: u.name,
    board: u.name.toUpperCase().slice(0, 10),
    gate: String.fromCharCode(65 + destinations.length),
    phrase: u.description[0] ?? "",
    image: u.image ?? rest.find((s) => s.image)?.image ?? "PRES_cabine_soin",
    intro: u.description,
    soins: rest,
  });
}

export const destinationOf = (soin: Soin) => destinations.find((d) => d.soins.includes(soin))!;
export const destinationUrl = (d: Destination) => `/v5/reserver/${d.slug}/`;
export const soinUrl = (soin: Soin) => `${destinationUrl(destinationOf(soin))}#soin-${soin.key}`;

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
  { href: "/v5/reserver/", label: "Réserver un soin", text: "Choisissez votre soin, puis votre date.", icon: "calendar", image: "MODG_0" },
  { href: "/v5/offrir/", label: "Offrir un soin", text: "La carte cadeau, à offrir en quelques minutes.", icon: "gift", image: "RICO_spa" },
  { href: "/v5/boutique/", label: "Nos produits", text: "La boutique en ligne, à retirer à l'institut.", icon: "leaf", image: "PRES_accueil" },
  { href: "/v5/institut/", label: "L'institut", text: "Marine, le lieu, et ce qui nous tient à cœur.", icon: "heart", image: "PRES_salle_attente" },
  { href: "/v5/quiz/", label: "Quel soin pour moi ?", text: "Quatre questions, et nos suggestions.", icon: "sparkles", image: "PRES_cabine_soin" },
] as const;

/** Trois soins mis en avant sur l'accueil, en cartes d'embarquement. */
export const highlights = ["120-50", "150-200", "150-100"].map(byKey);

/** Idées de cartes cadeaux. */
export const giftIdeas = ["200-350", "150-310", "120-50", "150-100"].map(byKey);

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
const reseaux = [
  { id: "instagram", name: "Instagram", text: "L'atmosphère de l'institut, les soins, les nouveautés." },
  { id: "facebook", name: "Facebook", text: "Les actualités, les offres et les informations pratiques." },
  { id: "tiktok", name: "TikTok", text: "Des vidéos courtes : soins, détente, découvertes." },
] as const;

/** Lien de chaque réseau, lu dans content.ts (infos.contacts.socials). */
export const socialLinks = reseaux.flatMap((r) => {
  const url = contact.socials[r.id];
  return url ? [{ ...r, url }] : [];
});

// ---------------------------------------------------------------- quiz

export interface QuizQuestion {
  /** Nom de la réponse. Plusieurs questions peuvent partager un id si leurs conditions s'excluent. */
  id: "qui" | "envie" | "precision" | "temps";
  title: string;
  /** La question n'est posée que si les réponses précédentes correspondent (toutes les clés). */
  when?: Partial<Record<QuizQuestion["id"], string[]>>;
  options: { value: string; label: string; hint?: string }[];
}

const temps: QuizQuestion["options"] = [
  { value: "court", label: "Environ 30 minutes", hint: "Une pause entre deux rendez-vous" },
  { value: "heure", label: "Environ une heure", hint: "Le temps de vraiment souffler" },
  { value: "long", label: "1 h 30 ou plus", hint: "Une vraie parenthèse" },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: "qui",
    title: "Pour qui est ce moment ?",
    options: [
      { value: "moi", label: "Pour moi", hint: "Un moment rien qu'à moi" },
      { value: "duo", label: "Pour nous deux", hint: "À partager" },
      { value: "ado", label: "Pour mon enfant ou mon ado", hint: "Dès 6 ans" },
      { value: "cadeau", label: "Pour l'offrir", hint: "Une carte cadeau" },
    ],
  },
  {
    id: "envie",
    title: "De quoi avez-vous le plus envie ?",
    when: { qui: ["moi", "cadeau"] },
    options: [
      { value: "detente", label: "Me détendre complètement", hint: "Massage, rituel, hammam…" },
      { value: "visage", label: "Prendre soin de mon visage", hint: "Éclat, fermeté, détente" },
      { value: "minceur", label: "Retrouver de la légèreté", hint: "Silhouette, jambes légères" },
      { value: "beaute", label: "Une mise en beauté", hint: "Regard, ongles, épilation, maquillage" },
    ],
  },
  {
    id: "precision",
    title: "Qu'est-ce qui vous attire le plus ?",
    when: { envie: ["detente"] },
    options: [
      { value: "massage", label: "Un massage", hint: "Des mains expertes, du dos aux pieds" },
      { value: "rituel", label: "Un rituel complet", hint: "Gommage, enveloppement, massage" },
      { value: "chaleur", label: "La chaleur", hint: "Hammam ou sauna japonais" },
      { value: "tete", label: "Le visage et la tête", hint: "Cuir chevelu, nuque, visage" },
    ],
  },
  {
    id: "precision",
    title: "Pour votre visage, vous cherchez plutôt…",
    when: { envie: ["visage"] },
    options: [
      { value: "eclat", label: "Un coup d'éclat", hint: "Une peau fraîche et lumineuse" },
      { value: "fermete", label: "De la fermeté", hint: "Rides, ovale du visage, taches" },
      { value: "detente", label: "Un moment de détente", hint: "Massage du visage, lâcher-prise" },
    ],
  },
  {
    id: "precision",
    title: "Que souhaitez-vous sublimer ?",
    when: { envie: ["beaute"] },
    options: [
      { value: "regard", label: "Le regard", hint: "Cils, sourcils" },
      { value: "mains", label: "Les mains ou les pieds", hint: "Soin, vernis semi-permanent" },
      { value: "epilation", label: "Une peau douce", hint: "Épilation à la cire ou définitive" },
      { value: "maquillage", label: "Le teint", hint: "Maquillage jour, soirée, mariage" },
    ],
  },
  { id: "temps", title: "Combien de temps avez-vous ?", when: { envie: ["detente", "visage", "minceur"] }, options: temps },
  { id: "temps", title: "Combien de temps avez-vous ?", when: { qui: ["ado"] }, options: temps },
];

/**
 * Les soins que le quiz peut proposer, avec les réponses qui leur correspondent.
 * Les soins proposés en complément d'un autre (Éclat Express, Regard Flash…) n'y figurent pas.
 */
export const quizCandidates: { key: string; tags: string[] }[] = [
  // Détente
  { key: "200-350", tags: ["detente", "massage"] },
  { key: "200-150", tags: ["detente", "massage"] },
  { key: "200-200", tags: ["detente", "massage"] },
  { key: "200-250", tags: ["detente", "massage"] },
  { key: "200-300", tags: ["detente", "massage"] },
  { key: "200-100", tags: ["detente", "massage"] },
  { key: "50-100", tags: ["detente", "massage"] },
  { key: "150-100", tags: ["detente", "rituel", "chaleur"] },
  { key: "150-150", tags: ["detente", "rituel"] },
  { key: "150-200", tags: ["detente", "rituel"] },
  { key: "150-250", tags: ["detente", "rituel"] },
  { key: "150-260", tags: ["detente", "rituel"] },
  { key: "50-50", tags: ["detente", "rituel"] },
  { key: "150-300", tags: ["detente", "chaleur"] },
  { key: "150-270", tags: ["detente", "chaleur"] },
  { key: "120-50", tags: ["detente", "tete", "visage"] },
  { key: "200-400", tags: ["detente", "tete"] },
  // Visage
  { key: "100-50", tags: ["visage", "detente", "eclat"] },
  { key: "100-410", tags: ["visage", "eclat"] },
  { key: "100-420", tags: ["visage", "fermete"] },
  { key: "100-430", tags: ["visage", "fermete", "eclat"] },
  { key: "100-225", tags: ["visage", "fermete"] },
  { key: "100-470", tags: ["visage", "fermete"] },
  { key: "100-440", tags: ["visage", "eclat"] },
  { key: "100-480", tags: ["visage", "eclat", "detente"] },
  { key: "100-250", tags: ["visage", "detente", "fermete"] },
  // Minceur : le bilan est toujours conseillé pour commencer.
  { key: "220-100", tags: ["minceur", "minceur-debut"] },
  { key: "220-150", tags: ["minceur"] },
  { key: "220-200", tags: ["minceur"] },
  { key: "220-250", tags: ["minceur"] },
  { key: "220-300", tags: ["minceur"] },
  // Mise en beauté
  { key: "260-150", tags: ["beaute", "regard"] },
  { key: "260-200", tags: ["beaute", "regard"] },
  { key: "260-250", tags: ["beaute", "regard"] },
  { key: "280-150", tags: ["beaute", "mains"] },
  { key: "280-200", tags: ["beaute", "mains"] },
  { key: "280-250", tags: ["beaute", "mains"] },
  { key: "300-750", tags: ["beaute", "epilation"] },
  { key: "300-100", tags: ["beaute", "epilation"] },
  { key: "310-50", tags: ["beaute", "epilation"] },
  { key: "270-150", tags: ["beaute", "maquillage"] },
  { key: "270-200", tags: ["beaute", "maquillage"] },
  { key: "270-250", tags: ["beaute", "maquillage"] },
  // À deux
  { key: "150-310", tags: ["duo"] },
  // Enfants et ados
  { key: "250-100", tags: ["ado"] },
  { key: "250-150", tags: ["ado"] },
  { key: "250-250", tags: ["ado"] },
  { key: "250-300", tags: ["ado"] },
];
quizCandidates.forEach((c) => byKey(c.key));
