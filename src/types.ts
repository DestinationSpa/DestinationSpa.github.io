// Forme des données du site (voir content.ts pour les valeurs).

/**
 * Texte avec mise en forme markdown simple :
 * *italique*, **gras**, `badge`, [lien](https://…).
 * Un "\n" force un retour à la ligne.
 */
export type Markdown = string;

/** Un élément du tableau = un paragraphe. */
export type Paragraphs = Markdown[];

/**
 * Nom d'une image du dossier images/, sans l'extension.
 * Ex : "SVGE_0" pour images/SVGE_0.png.
 */
export type ImageName = string;

/** Horaires d'ouverture d'une journée, ex : ["09h30", "19h00"]. `null` = fermé. */
export type OpeningHours = [opening: string, closing: string] | null;

export type Day = "lundi" | "mardi" | "mercredi" | "jeudi" | "vendredi" | "samedi" | "dimanche";

export interface Content {
  home: {
    title: Markdown;
    subtitle: Markdown;
    /** Bandeau sous le sous-titre (optionnel). */
    note?: Markdown;
  };

  /** Lien du bouton « réserver », sauf si une prestation définit le sien. */
  bookingUrl: string;

  introduction: {
    title: Markdown;
    text: Paragraphs;
    images: ImageName[];
  };

  infos: {
    title: Markdown;
    /** Affichés dans l'ordre où ils sont écrits. */
    hours: Record<Day, OpeningHours>;
    contacts: {
      phone: string;
      email: string;
      address: string;
      postcode: string;
      city: string;
      mapsUrl: string;
      /** Position GPS [latitude, longitude] : carte et itinéraires (Google Maps, Waze, Plans). */
      coordinates: [latitude: number, longitude: number];
      /** Identifiant de la fiche Google (« ChIJ… ») : liens vers les avis Google et « laisser un avis ». */
      googlePlaceId?: string;
      /** La clé est le nom de l'icône dans public/icons/ (ex : "facebook" → facebook.svg). */
      socials: Record<string, string>;
    };
  };

  benefits: {
    title: Markdown;
    categories: Category[];
  };
}

export interface Category {
  /**
   * Identifiant PERMANENT : il apparaît dans les liens (#category-100).
   * Ne jamais le modifier ; pour une nouvelle catégorie, prendre un numéro jamais utilisé.
   */
  id: number;
  title: Markdown;
  image?: ImageName;
  description: Paragraphs;
  benefits: Benefit[];
}

export interface Benefit {
  /**
   * Identifiant PERMANENT, unique au sein de sa catégorie (#benefit-100-50).
   * Ne jamais le modifier ; pour une nouvelle prestation, prendre un numéro jamais utilisé.
   */
  id: number;
  /** La durée s'écrit en badge à la fin du titre : "Soin Signature `02:00`". */
  title: Markdown;
  image?: ImageName;
  /** En euros, ex : 89 ou 89.90 */
  price: number;
  /** Affiche le lien « + voir plus » vers la description complète. */
  more?: boolean;
  description?: Paragraphs;
  /** Lien de réservation spécifique (par défaut : bookingUrl). */
  bookingUrl?: string;
}
