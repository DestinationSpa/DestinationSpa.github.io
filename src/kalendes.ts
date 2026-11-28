// Prise de rendez-vous en ligne avec Kalendes, intégrée au site (« marque blanche »).
// Documentation : https://help.kalendes.com/fr/article/marque-blanche-13h9u79/
//
// Tout se règle ici, côté site : rien n'est modifié dans le compte Kalendes.
//   /reserver/            la page de réservation, avec DEFAULT_SETTINGS ou les réglages
//                         passés dans l'URL (ex : /reserver/?pageAtStart=gift)
//   /reserver/reglages/   page de test pour choisir et comparer les réglages

/** Adresse Kalendes de l'institut : https://destinationspa.kalendes.com */
export const KALENDES_HOST = "destinationspa";

/** Page Kalendes vers laquelle redirige actuellement spadestination.fr (voir src/pages/index.astro). */
export const KALENDES_PUBLIC_URL = "https://www.kalendes.com/site/destinationspa/welcome";

export interface KalendesSettings {
  /** Façon d'afficher Kalendes sur le site. */
  integration: "page" | "popup" | "widget" | "lien";
  /** Prestations en une seule liste (SIMPLE) ou regroupées par famille (SIMPLE2). */
  displayMode: "SIMPLE" | "SIMPLE2";
  /** Module ouvert au démarrage. */
  pageAtStart: "reserve" | "gift" | "buy" | "buy_reserve";
  /** Boutons de navigation entre les modules, affichés en haut. */
  buttons: ("reserve" | "gift" | "buy" | "buyReserve")[];
  /** Couleurs de Kalendes, ou adaptées à celles du site. */
  theme: "site" | "kalendes";
  /** Position de la fenêtre (ancien widget uniquement). */
  position: "BottomRight" | "BottomLeft" | "TopRight" | "TopLeft" | "Centered";
}

/** Réglages utilisés quand l'URL n'en précise pas. */
export const DEFAULT_SETTINGS: KalendesSettings = {
  integration: "page",
  displayMode: "SIMPLE2",
  pageAtStart: "reserve",
  buttons: [],
  theme: "site",
  position: "BottomRight",
};

interface Choice {
  label: string;
  help?: string;
  /** Plusieurs valeurs possibles (cases à cocher). */
  multiple?: boolean;
  /** Ne concerne que certaines intégrations. */
  onlyFor?: KalendesSettings["integration"][];
  options: Record<string, string>;
}

/** Les choix proposés sur /reserver/reglages/ : valeur → libellé. */
export const CHOICES: Record<keyof KalendesSettings, Choice> = {
  integration: {
    label: "Intégration",
    options: {
      page: "Marque blanche : Kalendes affiché dans la page du site",
      popup: "Marque blanche en fenêtre : Kalendes s'ouvre par-dessus la page",
      widget: "Ancien widget : fenêtre flottante dans un coin de la page",
      lien: "Simple lien : ouvre le site destinationspa.kalendes.com",
    },
  },
  pageAtStart: {
    label: "Module ouvert au démarrage",
    onlyFor: ["page", "popup"],
    options: {
      reserve: "Prise de rendez-vous",
      gift: "Carte cadeau",
      buy: "Boutique en ligne",
      buy_reserve: "Boutique et rendez-vous",
    },
  },
  displayMode: {
    label: "Affichage des prestations",
    onlyFor: ["page", "popup"],
    options: {
      SIMPLE2: "Par famille (comme les catégories du site)",
      SIMPLE: "En une seule liste",
    },
  },
  buttons: {
    label: "Boutons de navigation",
    help: "Affichés en haut du module pour passer de l'un à l'autre.",
    multiple: true,
    onlyFor: ["page", "popup"],
    options: {
      reserve: "« Prendre RDV »",
      gift: "« Offrir » (carte cadeau)",
      buy: "« Nos produits » (boutique)",
      buyReserve: "« Prendre RDV » (boutique et rendez-vous)",
    },
  },
  theme: {
    label: "Couleurs",
    onlyFor: ["page", "popup"],
    options: {
      site: "Aux couleurs du site",
      kalendes: "Couleurs d'origine de Kalendes",
    },
  },
  position: {
    label: "Position de la fenêtre",
    onlyFor: ["widget"],
    options: {
      BottomRight: "En bas à droite",
      BottomLeft: "En bas à gauche",
      TopRight: "En haut à droite",
      TopLeft: "En haut à gauche",
      Centered: "Au centre",
    },
  },
};

/** Réglages lus dans l'URL ; ce qui manque ou est invalide prend la valeur par défaut. */
export function readSettings(params: URLSearchParams): KalendesSettings {
  const settings: Record<string, unknown> = { ...DEFAULT_SETTINGS };
  for (const [key, choice] of Object.entries(CHOICES)) {
    const values = params.getAll(key).flatMap((value) => value.split(","));
    if (values.length === 0) continue; // absent de l'URL
    const valid = values.filter((value) => value in choice.options);
    if (choice.multiple) settings[key] = valid;
    else if (valid.length) settings[key] = valid[0];
  }
  return settings as unknown as KalendesSettings;
}
