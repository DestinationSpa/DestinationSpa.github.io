// Données dérivées de content.ts, partagées par les maquettes /v1, /v2 et /v3 :
// titres découpés (nom, durée, étiquettes), prix formatés, liens d'itinéraire,
// horaires regroupés, données structurées pour Google…
import { content } from "../content";
import { markdownToHtml } from "../markdown";
import type { Benefit, Category, Day, OpeningHours } from "../types";

// ---------------------------------------------------------------- textes

/** "Soins Enfants\net Adolescents" → "Soins Enfants et Adolescents" ; retire aussi le markdown. */
export function plain(text: string): string {
  return text
    .replace(/\\n|\n/g, " ")
    .replace(/[*_`]/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** Markdown → HTML (en ligne), comme le site actuel. */
export const md = markdownToHtml;

/** "Soins du Visage Bio" → "soins-du-visage-bio" */
export function slugify(text: string): string {
  return plain(text)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** "ROUTE NATIONALE 113" → "Route Nationale 113" */
function titleCase(text: string): string {
  return text.toLowerCase().replace(/(^|[\s-])\p{L}/gu, (c) => c.toUpperCase());
}

// ---------------------------------------------------------------- durées et prix

/** 90 → "1 h 30", 45 → "45 min", 60 → "1 h" */
export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
}

/** 89 → "89 €", 89.9 → "89,90 €" */
export function formatPrice(euros: number): string {
  const decimals = Number.isInteger(euros) ? 0 : 2;
  return `${euros.toLocaleString("fr-FR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })} €`;
}

/**
 * Découpe un titre de prestation : "Soin Signature `02:00`" → nom "Soin Signature", 120 min.
 * Les autres badges (`FORFAIT`…) deviennent des étiquettes.
 */
export function parseTitle(title: string) {
  const badges = [...title.matchAll(/`([^`]+)`/g)].map((m) => m[1]!);
  const durationBadge = badges.find((b) => /^\d{1,2}:\d{2}$/.test(b));
  const [h, m] = durationBadge ? durationBadge.split(":").map(Number) : [];
  const minutes = durationBadge ? h! * 60 + m! : undefined;
  return {
    name: plain(title.replace(/`[^`]+`/g, "")),
    minutes,
    duration: minutes ? formatDuration(minutes) : undefined,
    tags: badges.filter((b) => b !== durationBadge),
  };
}

// ---------------------------------------------------------------- soins

export interface Soin extends Benefit, ReturnType<typeof parseTitle> {
  /** Identifiant permanent, comme les ancres du site actuel : "100-50". */
  key: string;
  slug: string;
  priceLabel: string;
  /** Réservable en ligne (un article Kalendes) ; sinon par téléphone ou à l'institut (cures, Passeport). */
  online: boolean;
  category: Pick<Category, "id"> & { name: string; slug: string };
  /** Premier paragraphe, pour les cartes. */
  summary?: string;
}

export interface Univers extends Omit<Category, "benefits"> {
  name: string;
  slug: string;
  soins: Soin[];
  fromPrice: number;
}

const bookingUrl = content.bookingUrl;

export const univers: Univers[] = content.benefits.categories.map((category) => {
  const name = plain(category.title);
  const slug = slugify(category.title);
  const soins = category.benefits.map<Soin>((benefit) => ({
    ...benefit,
    ...parseTitle(benefit.title),
    key: `${category.id}-${benefit.id}`,
    slug: slugify(parseTitle(benefit.title).name),
    priceLabel: formatPrice(benefit.price),
    bookingUrl: benefit.bookingUrl ?? bookingUrl,
    online: !!benefit.bookingUrl,
    category: { id: category.id, name, slug },
    summary: benefit.description?.[0],
  }));
  return { ...category, name, slug, soins, fromPrice: Math.min(...soins.map((s) => s.price)) };
});

export const allSoins: Soin[] = univers.flatMap((u) => u.soins);

/** Les voyages bien-être : soins dont le nom évoque une destination (pour la maquette « voyage »). */
export const destinations = [
  { country: "Orient", soin: "150-100", mood: "Vapeur, savon noir & argan" },
  { country: "Afrique", soin: "150-150", mood: "Baobab & plantes d'Afrique" },
  { country: "Polynésie", soin: "150-200", mood: "Monoï, mangue & frangipanier" },
  { country: "Amazonie", soin: "150-250", mood: "Sucre roux, noix du Brésil & bambou" },
  { country: "Japon", soin: "150-260", mood: "Sésame, lemongrass & jasmin" },
  { country: "Inde", soin: "100-250", mood: "Massage ancestral du Kerala" },
].map((d) => ({ ...d, soin: allSoins.find((s) => s.key === d.soin)! }));

/** Forfaits et abonnements, regroupés depuis plusieurs catégories. */
export const abonnements = ["200-50", "100-400", "150-280"].map((key) => allSoins.find((s) => s.key === key)!);

// ---------------------------------------------------------------- réservation

export const booking = {
  url: bookingUrl,
  giftCards: `${bookingUrl}?pageAtStart=gift`,
  /** Boutique en ligne Kalendes (Click & Collect). */
  shop: `${bookingUrl}?pageAtStart=buy`,
};

/**
 * Lien « Offrir ce soin » : le module carte cadeau de Kalendes, avec le soin déjà ajouté à la carte
 * (« A la carte », voir le paramètre `cadeau` de src/pages/reserver/index.astro). Sans numéro Kalendes
 * (soin non réservable en ligne), le module carte cadeau simplement.
 */
export function giftUrl(soin: Pick<Soin, "bookingUrl">): string {
  const article = soin.bookingUrl && new URL(soin.bookingUrl, "https://spadestination.fr").searchParams.get("article");
  return article ? `${booking.giftCards}&cadeau=${article}` : booking.giftCards;
}

// ---------------------------------------------------------------- contact et accès

const contacts = content.infos.contacts;
const [lat, lon] = contacts.coordinates;
const street = titleCase(contacts.address);
const city = titleCase(contacts.city);
const fullAddress = `${street}, ${contacts.postcode} ${city}`;
const placeQuery = `${content.home.title}, ${fullAddress}`;
const phoneDigits = contacts.phone.replace(/\D/g, "");

export const contact = {
  phone: contacts.phone,
  email: contacts.email,
  street,
  postcode: contacts.postcode,
  city,
  fullAddress,
  lat,
  lon,
  socials: contacts.socials,
  tel: `tel:+33${phoneDigits.replace(/^0/, "")}`,
  sms: `sms:+33${phoneDigits.replace(/^0/, "")}`,
  mailto: `mailto:${contacts.email}`,
  /** Fiche vCard générée par src/pages/destination-spa.vcf.ts. */
  vcard: "/destination-spa.vcf",
};

/** Liens vers les applications de navigation et de cartes. */
export const maps = {
  /** Fiche Google de l'institut (avis, photos, horaires). */
  google: contacts.mapsUrl,
  /** Itinéraire Google Maps depuis la position du visiteur. */
  googleDirections:
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(placeQuery)}` +
    (contacts.googlePlaceId ? `&destination_place_id=${contacts.googlePlaceId}` : ""),
  waze: `https://waze.com/ul?ll=${lat},${lon}&navigate=yes`,
  apple: `https://maps.apple.com/?daddr=${lat},${lon}&q=${encodeURIComponent(content.home.title)}`,
  /** Carte Google intégrée (dépose des cookies Google : à charger après un clic). */
  googleEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(placeQuery)}&ll=${lat},${lon}&z=15&output=embed`,
  /** Carte OpenStreetMap intégrée (sans cookies). */
  osmEmbed: `https://www.openstreetmap.org/export/embed.html?bbox=${lon - 0.012},${lat - 0.006},${lon + 0.012},${lat + 0.006}&layer=mapnik&marker=${lat},${lon}`,
  osm: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=16/${lat}/${lon}`,
  /** Avis Google : la liste des avis de la fiche de l'institut. */
  reviews: contacts.googlePlaceId
    ? `https://search.google.com/local/reviews?placeid=${contacts.googlePlaceId}`
    : `https://www.google.com/search?q=${encodeURIComponent(placeQuery + " avis")}`,
  /** Formulaire Google « laisser un avis » (null sans identifiant de fiche). */
  writeReview: contacts.googlePlaceId ? `https://search.google.com/local/writereview?placeid=${contacts.googlePlaceId}` : null,
};

/** Boutons « itinéraire », dans l'ordre d'affichage. */
export const directions = [
  { label: "Google Maps", href: maps.googleDirections, icon: "navigation" },
  { label: "Waze", href: maps.waze, icon: "car" },
  { label: "Plans", href: maps.apple, icon: "apple" },
] as const;

// ---------------------------------------------------------------- horaires

export const DAYS: Day[] = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
const capitalize = (s: string) => s[0]!.toUpperCase() + s.slice(1);

/** "09h30" → "9h30" */
export const formatHour = (hour: string) => hour.replace(/^0/, "");

export const hours = DAYS.map((day) => {
  const value = content.infos.hours[day];
  return {
    day,
    label: capitalize(day),
    short: capitalize(day.slice(0, 3)),
    hours: value,
    text: value ? `${formatHour(value[0])} – ${formatHour(value[1])}` : "Fermé",
  };
});

/** Jours consécutifs aux mêmes horaires : "Mardi – Vendredi : 9h30 – 19h00". */
export const hoursSummary = hours.reduce<{ from: string; to: string; text: string; open: boolean }[]>((groups, h) => {
  const last = groups.at(-1);
  if (last && last.text === h.text) last.to = h.label;
  else groups.push({ from: h.label, to: h.label, text: h.text, open: !!h.hours });
  return groups;
}, []).map((g) => ({ ...g, days: g.from === g.to ? g.from : `${g.from} – ${g.to}` }));

/** Données lues par src/lib/open-status.ts dans le navigateur. */
export const hoursJson = JSON.stringify(content.infos.hours satisfies Record<Day, OpeningHours>);

// ---------------------------------------------------------------- Google (données structurées)

const englishDays: Record<Day, string> = {
  lundi: "Monday",
  mardi: "Tuesday",
  mercredi: "Wednesday",
  jeudi: "Thursday",
  vendredi: "Friday",
  samedi: "Saturday",
  dimanche: "Sunday",
};

/** L'institut en une phrase (moins de 160 caractères) : description de l'accueil pour Google, et fiche de l'institut. */
export const siteDescription = `Institut de beauté et spa à ${city}, près de Bordeaux : massages, rituels du monde, Head Spa japonais, soins du visage bio, hammam et sauna. Réservez en ligne.`;

/** Où se trouve l'institut, pour les personnes qui cherchent « près de chez moi » (page Horaires & accès, questions fréquentes). */
export const situation = {
  bordeaux: "à une vingtaine de kilomètres au sud de Bordeaux",
  /** Les communes voisines, à quelques minutes en voiture. */
  voisines: ["Castres-Gironde", "Portets", "Saint-Médard-d'Eyrans", "La Brède"],
};

/**
 * Description de l'institut pour Google (schema.org) : adresse, horaires, téléphone, position…
 * Permet d'afficher ces informations directement dans les résultats de recherche.
 * Avec, dans le même bloc : le site (son nom dans les résultats de Google) et le fil d'Ariane de la page.
 */
export function jsonLd(
  siteUrl: string,
  image?: string,
  options: {
    /** Les soins par catégorie (par défaut : toutes les catégories de content.ts). */
    catalog?: { name: string; soins: Soin[] }[];
    /** Note moyenne et nombre d'avis (Google). */
    rating?: { value: number; count: number };
    /** Fil d'Ariane de la page, de l'accueil à la page elle-même (adresses complètes). */
    breadcrumbs?: { name: string; url: string }[];
  } = {},
) {
  const catalog = options.catalog ?? univers.map((u) => ({ name: u.name, soins: u.soins }));
  const institut = {
    "@type": ["BeautySalon", "DaySpa"],
    "@id": `${siteUrl}#institut`,
    name: content.home.title,
    description: siteDescription,
    url: siteUrl,
    image,
    founder: { "@type": "Person", name: "Marine", jobTitle: "Esthéticienne diplômée et bio-esthéticienne" },
    foundingDate: "2022-11-01",
    ...(options.rating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: options.rating.value,
        reviewCount: options.rating.count,
        bestRating: 5,
      },
    }),
    telephone: `+33${phoneDigits.replace(/^0/, "")}`,
    email: contacts.email,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: street,
      postalCode: contacts.postcode,
      addressLocality: city,
      addressCountry: "FR",
    },
    geo: { "@type": "GeoCoordinates", latitude: lat, longitude: lon },
    hasMap: maps.google,
    sameAs: Object.values(contacts.socials),
    openingHoursSpecification: hours
      .filter((h) => h.hours)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: englishDays[h.day],
        opens: h.hours![0].replace("h", ":"),
        closes: h.hours![1].replace("h", ":"),
      })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: plain(content.benefits.title),
      itemListElement: catalog.map((c) => ({
        "@type": "OfferCatalog",
        name: c.name,
        itemListElement: c.soins.map((s) => ({
          "@type": "Offer",
          price: s.price,
          priceCurrency: "EUR",
          // Une première ligne qui renvoie vers une variante (lien) ne décrit pas le soin : pas de description.
          itemOffered: { "@type": "Service", name: s.name, ...(s.summary && !s.summary.includes("](") && { description: plain(s.summary) }) },
          ...(s.bookingUrl && { url: new URL(s.bookingUrl, siteUrl).href }),
        })),
      })),
    },
  };
  const site = {
    "@type": "WebSite",
    "@id": `${siteUrl}#site`,
    name: content.home.title,
    url: siteUrl,
    inLanguage: "fr-FR",
    publisher: { "@id": institut["@id"] },
  };
  const crumbs = options.breadcrumbs && {
    "@type": "BreadcrumbList",
    itemListElement: options.breadcrumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
  };
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [institut, site, ...(crumbs ? [crumbs] : [])] });
}

// ---------------------------------------------------------------- engagements

/** Points forts de l'institut, résumés à partir de la présentation (introduction.text). */
export const engagements = [
  {
    icon: "leaf",
    title: "Bio & fabriqué en France",
    text: "Des produits naturels et/ou biologiques, sélectionnés pour leur efficacité et les engagements des marques.",
  },
  {
    icon: "sparkles",
    title: "Diagnostic personnalisé",
    text: "Chaque personne est unique : un diagnostic est réalisé ensemble pour des conseils sur-mesure.",
  },
  {
    icon: "award",
    title: "Diplômée d'État",
    text: "Une esthéticienne et spa praticienne passionnée par son métier.",
  },
  {
    icon: "heart",
    title: "Experte minceur",
    text: "Programmes minceur personnalisés et madérothérapie.",
  },
] as const;

// ---------------------------------------------------------------- questions fréquentes

const find = (key: string) => allSoins.find((s) => s.key === key)!;

/**
 * Réponses rédigées uniquement à partir des informations
 * de content.ts et des fiches Kalendes, relues par Marine (décembre 2026). Markdown accepté.
 */
export const faq: { question: string; answer: string }[] = [
  {
    question: "Quels produits utilisez-vous ?",
    answer:
      `Des produits naturels et/ou biologiques, de fabrication française, sélectionnés pour leur efficacité et les engagements des marques : *Estime & Sens* pour les soins du visage bio et les produits, *Equatoria* pour les rituels et modelages du monde, *1944 Paris* pour le maquillage et le vernis semi-permanent vegan. Nos cires d'épilation contiennent de la résine de pin et du beurre de karité. Les produits sont aussi en vente dans la [boutique en ligne](${booking.shop}), à retirer à l'institut.`,
  },
  {
    question: "Mes soins seront-ils adaptés à ma peau ?",
    answer:
      "Chaque personne est unique : un diagnostic est réalisé ensemble au début du soin, afin de choisir le protocole adapté et de vous donner des conseils personnalisés. Les soins *Estime & Sens* s'adaptent à chaque type de peau et à chaque âge, jusqu'aux peaux matures.",
  },
  {
    question: "Proposez-vous des soins pour les enfants et les adolescents ?",
    answer: `Oui : la *Mini-escale bien-être* (${find("250-100").duration}, ${find("250-100").priceLabel}) dès 6 ans, puis le *Soin du dos anti-stress* et le *Soin visage bio-actif purifiant* dès 12 ans.`,
  },
  {
    question: "Comment se passe une cure minceur ?",
    answer: `Tout commence par un *Bilan minceur* d'${find("220-100").duration} (${find("220-100").priceLabel}) pour comprendre vos besoins. Le programme, le nombre de séances et le prix sont ensuite établis sur-mesure : madérothérapie, Bioslimming, sauna japonais…`,
  },
  {
    question: "Existe-t-il des abonnements ?",
    answer: `Oui : le *Passeport* (5 massages d'une heure au choix pendant 1 an, ${find("200-50").priceLabel}), les cures de 6 soins visage (*Sublime & Ridoki*, *Dermo Soin Perfecteur*), la *cure de sauna japonais* (12 séances dont 2 offertes, ${find("150-280").priceLabel}), et des forfaits en épilation définitive et en photorajeunissement.`,
  },
  {
    question: "Peut-on venir à deux ?",
    answer: `Oui : le *Hammam Duo* (${find("150-310").duration}, ${find("150-310").priceLabel}) se partage, et le hammam est privatisable jusqu'à 3 personnes.`,
  },
  {
    question: "Comment se passe l'épilation définitive ?",
    answer: `La première visite commence par un *diagnostic et un test flash* (${find("310-50").priceLabel}). Les séances se font ensuite à la lumière pulsée (IPL), à l'unité ou en forfait.`,
  },
  {
    question: "Le hammam et le sauna sont-ils déconseillés dans certains cas ?",
    answer:
      "Oui. Le hammam est déconseillé aux femmes enceintes et en cas de maladies cardiovasculaires, troubles respiratoires, affections cutanées, fièvre ou symptômes grippaux. Le sauna japonais est déconseillé notamment pendant la grossesse, avec un pacemaker, en cas d'insuffisance cardiaque, d'épilepsie ou de problèmes veineux. En cas de doute, demandez conseil à l'institut.",
  },
  {
    question: "Peut-on offrir un soin ?",
    answer: `Bien sûr ! Offrez une expérience bien-être inoubliable avec nos [billets cadeaux](${booking.giftCards}), en vente en ligne.`,
  },
  {
    question: "Où se trouve l'institut ?",
    answer: `Au ${fullAddress}, sur la route nationale, ${situation.bordeaux} et à quelques minutes de ${situation.voisines.slice(0, -1).join(", ")} et ${situation.voisines.at(-1)}. Ouvrez l'itinéraire dans [Google Maps](${maps.googleDirections}), [Waze](${maps.waze}) ou [Plans](${maps.apple}).`,
  },
];

export { content };
