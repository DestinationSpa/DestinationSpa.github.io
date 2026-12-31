import type { Content } from "./types";

// Tout le contenu du site est ici.
// La forme attendue de chaque champ est décrite dans types.ts.
//
// Prestations, prix et durées : alignés sur le module de réservation Kalendes
// (destinationspa.kalendes.com) le 31 décembre 2026.

// Réservation et cartes cadeaux : Kalendes, intégré au site (voir src/kalendes.ts).
// Les boutons ouvrent directement la réservation (réglages : DEFAULT_SETTINGS de src/kalendes.ts) ;
// la page /reserver/reglages/ reste disponible pour comparer d'autres réglages.
const BOOKING = "/reserver/";
const GIFT_CARDS = `${BOOKING}?pageAtStart=gift`;

/**
 * Lien « réserver » qui ouvre directement la prestation dans Kalendes.
 * Le numéro est l'identifiant de la prestation dans Kalendes.
 */
const book = (kalendesArticle: number) => `${BOOKING}?article=${kalendesArticle}`;

/** Lien markdown vers une variante (autre prestation Kalendes, avec sa propre durée), dans une description. */
const lien = (texte: string, kalendesArticle: number) => `[${texte}](${book(kalendesArticle)})`;

export const content: Content = {
  home: {
    title: "Destination Spa",
    subtitle: "Institut de Beauté & Spa à Beautiran",
    note: `[Offrez-vous une expérience bien-être](${GIFT_CARDS})\n[inoubliable avec nos billets cadeaux !](${GIFT_CARDS})`,
  },

  bookingUrl: BOOKING,

  introduction: {
    title: "L'Institut",
    // Texte de Marine, repris de sa présentation sur Kalendes.
    text: [
      "__*Marine*, esthéticienne et fondatrice__\n__de *Destination Spa*__",
      "*Destination Spa* est un lieu confidentiel dédié au bien-être global, où chaque soin est pensé comme une parenthèse hors du temps.",
      "Je suis Marine, esthéticienne diplômée et bio-esthéticienne. Très tôt, j'ai été marquée par les personnes autour de moi qui, à force de donner aux autres, s'oubliaient elles-mêmes. C'est de cette prise de conscience qu'est né *Destination Spa* : un espace pour ralentir, respirer et se recentrer.",
      "Mon approche du soin est personnalisée, attentive et respectueuse du corps. Chaque personne est unique, chaque peau, chaque besoin l'est aussi. Avant chaque prestation, un temps d'échange permet d'adapter le soin avec justesse, dans une vision globale du bien-être.",
      "Au sein de l'institut, je vous propose des **soins du visage bio** sur mesure après un diagnostic précis, des **rituels du monde** inspirés de traditions ancestrales (Inde, Japon, Polynésie, Amazonie, Orient), un **Head Spa japonais**, des **soins minceur** experts dont la madérothérapie, un **hammam** et un **sauna japonais**, des soins pour enfants et adolescents, du maquillage pour toutes occasions, des épilations douces et précises, de l'**épilation définitive** et du **photorajeunissement**.",
      "Les produits utilisés sont naturels, biologiques et fabriqués en France, rigoureusement sélectionnés pour leur efficacité, leur sensorialité et leurs valeurs.",
      "Chez *Destination Spa*, le soin ne se résume pas à un protocole : c'est une expérience, un moment d'écoute, de détente et de rééquilibrage. Vous venez pour un soin. Vous repartez apaisé, recentré, pleinement reconnecté à vous-même.",
    ],
    images: [
      "PRES_logo",
      "marine-estheticienne-destination-spa",
      "accueil-institut-destination-spa-beautiran",
      "cabine-soin-visage-beautiran",
      "salle-attente-institut-beaute-beautiran",
      "PRES_hammam",
    ],
  },

  infos: {
    title: "Horaires & Contacts",
    hours: {
      lundi: null,
      mardi: ["09h30", "19h00"],
      mercredi: ["09h30", "18h00"],
      jeudi: ["09h30", "19h00"],
      vendredi: ["09h30", "19h00"],
      samedi: ["09h30", "17h00"],
      dimanche: null,
    },
    contacts: {
      phone: "05 57 54 87 23",
      email: "destinationspa.beautiran@gmail.com",
      address: "62 ROUTE NATIONALE 113",
      postcode: "33640",
      city: "BEAUTIRAN",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Destination%20Spa&query_place_id=ChIJIfYdTw49VQ0RJ2S6JdInoLY",
      coordinates: [44.700089783530224, -0.4500258189318575],
      googlePlaceId: "ChIJIfYdTw49VQ0RJ2S6JdInoLY",
      socials: {
        instagram: "https://www.instagram.com/destinationspa.beautiran/",
        facebook: "https://www.facebook.com/DestinationSpa.InstitutdeBeaute/",
        tiktok: "https://www.tiktok.com/@destinationspa33",
      },
    },
  },

  benefits: {
    title: "Les Soins",
    categories: [
      {
        id: 50,
        title: "Soin de Saison",
        image: "SAIS_0",
        description: [
          "Un soin éphémère, à découvrir le temps d'une saison.",
        ],
        benefits: [
          {
            id: 50,
            title: "Escale Chocolat Chaud `01:00`",
            image: "escale-chocolat-chaud-soin-de-saison",
            price: 75,
            more: true,
            bookingUrl: book(3093077),
            description: [
              "Offrez-vous une parenthèse de douceur pendant la saison froide. Ce soin corps signature de *Destination Spa* associe un massage du dos et de la nuque à l'huile parfumée au chocolat noir et un enveloppement chaud au cacao, pour une relaxation profonde et enveloppante.",
              "Une escale idéale pour relâcher les tensions et retrouver calme et sérénité.",
              "`SAISON` Disponible jusqu'au 20 mars 2027. Places limitées.",
            ],
          },
          {
            id: 100,
            title: "Massage Créole aux Coquillages Chauds `01:00`",
            image: "massage-creole-coquillages-chauds",
            price: 75,
            more: true,
            bookingUrl: book(2743155),
            description: [
              "Une invitation à l'évasion vers les îles au sable chaud, bordées de cocotiers et synonymes d'éternel été. Le massage aux coquillages chauds, réalisé avec le nectar créole à la noix de coco, détend en profondeur les muscles, relâche les tensions et nourrit la peau, pour un moment de bien-être intense et dépaysant.",
              "`SAISON` Disponible du 1er janvier au 20 mars 2027.",
            ],
          },
        ],
      },
      {
        id: 100,
        title: "Soins du Visage Bio",
        image: "SVGE_0",
        description: [
          "Soins du visage bio, avec la marque *Estime & Sens*, des cosmétiques certifiés bio pour chaque type de peau et chaque âge. Personnalisables car aucune peau ne ressemble à la vôtre.",
        ],
        benefits: [
          {
            id: 50,
            title: "Soin Signature `01:45`",
            image: "soin_signature",
            price: 130,
            more: true,
            bookingUrl: book(2782843),
            description: [
              "Ce soin unique vous offre une prise en charge globale pour un bien-être absolu. Plongez vos pieds dans un bain aux huiles essentielles anti-stress, poursuivez votre chemin avec un nettoyage du visage adapté à votre maturité de peau, relâchez tous vos muscles du visage avec le massage Absolu Lift, terminez votre voyage par un masque crème 100 % sur mesure. Votre peau sera apaisée, raffermie et réhydratée.",
            ],
          },
          {
            id: 410,
            title: "Soin Bio Expert `01:15`",
            image: "soin-bio-expert-visage",
            price: 85,
            bookingUrl: book(2743076),
            description: [
              "Un soin visage personnalisé qui cible les besoins spécifiques de votre peau pour apaiser, hydrater ou revitaliser, et révéler un teint éclatant et confortable.",
            ],
          },
          {
            id: 420,
            title: "Soin Sublime & Ridoki `01:20`",
            image: "soin-sublime-ridoki-visage",
            price: 95,
            more: true,
            bookingUrl: book(2743077),
            description: [
              "Un soin visage expert dédié aux peaux matures, alliant actifs bio performants et stimulation ciblée au Ridoki. Il redonne fermeté, éclat et tonicité à la peau tout en lissant les traits et en révélant un visage visiblement revitalisé.",
              "`CURE` 6 soins : `290 €`. En cure intensive (un soin par semaine pendant 6 semaines) ou en entretien (un soin toutes les 2 à 3 semaines).",
            ],
          },
          {
            id: 430,
            title: "Dermo Soin Perfecteur `01:30`",
            image: "dermo-soin-perfecteur-visage",
            price: 105,
            more: true,
            bookingUrl: book(2743078),
            description: [
              "Un soin du visage d'exception de 90 minutes, alliant actifs cosméceutiques bio et techniques de massage rares (lifting japonais, yoga du visage, gua sha). Une véritable parenthèse de luxe pour une peau visiblement lissée, repulpée et éclatante de jeunesse.",
              "`CURE` 6 soins : `355 €`. En cure intensive (un soin par semaine pendant 6 semaines) ou en entretien (un soin toutes les 2 à 3 semaines).",
            ],
          },
          // Les cures (6 soins) : visibles sur Kalendes, mais pas réservables en ligne (pas de bookingUrl).
          {
            id: 425,
            title: "Cure Sublime & Ridoki",
            image: "cure-sublime-ridoki",
            price: 290,
            more: true,
            description: [
              "6 Soins Sublime & Ridoki pour redessiner les contours du visage : le modelage agit sur toutes les couches de la peau et stimule les muscles du visage. Grâce au Ridoki, la peau gagne en tonicité et en élasticité, pour un teint plus lumineux et rajeuni durablement.",
              "En cure intensive : un soin par semaine pendant 6 semaines, pour des résultats visibles plus rapidement, avec une routine adaptée à la maison.",
              "En entretien : un soin toutes les 2 à 3 semaines, pour garder les résultats d'une cure intensive et prendre soin de votre peau toute l'année.",
            ],
          },
          {
            id: 435,
            title: "Cure Dermo Soin Perfecteur",
            image: "cure-dermo-soin-perfecteur",
            price: 355,
            more: true,
            description: [
              "6 Dermo Soins Perfecteurs qui mettent à l'honneur la technicité du modelage, entre yoga du visage et lifting naturel japonais, pour prolonger durablement l'effet lissant et repulpant.",
              "En cure intensive : un soin par semaine pendant 6 semaines, pour des résultats visibles plus rapidement, avec une routine adaptée à la maison.",
              "En entretien : un soin toutes les 2 à 3 semaines, pour garder les résultats d'une cure intensive et prendre soin de votre peau toute l'année.",
            ],
          },
          {
            id: 225,
            title: "Absolu Lift `01:00`",
            image: "absolu_lift",
            price: 80,
            more: true,
            bookingUrl: book(2743074),
            description: [
              "Massage facialiste du visage permettant de redonner éclat, fermeté et jeunesse à votre peau. Grâce à un travail en profondeur des muscles faciaux, ce soin permet de définir l'ovale du visage, de mettre en valeur les pommettes, d'élargir le regard et d'atténuer les rides.",
            ],
          },
          {
            id: 440,
            title: "Soin Drainant aux Brosses Lymphatiques TLB `00:45`",
            image: "soin-drainant-brosses-lymphatiques",
            price: 55,
            more: true,
            bookingUrl: book(3102357),
            description: [
              "Un soin visage drainant réalisé à l'aide de brosses lymphatiques TLB, alliant gestuelle précise et stimulation douce pour favoriser le drainage, décongestionner les traits et raviver l'éclat du teint. Le visage paraît plus frais, reposé et lumineux.",
              "`OPTION` `+20 min` · `20 €` : le drainage aux brosses TLB, en complément d'un autre soin du visage.",
            ],
          },
          {
            id: 450,
            title: "Pause Sérénité `01:00`",
            image: "pause-serenite-soin-visage-femme-enceinte",
            price: 69,
            more: true,
            bookingUrl: book(2860497),
            description: [
              "Un soin visage enveloppant spécialement conçu pour les femmes enceintes dès le 4ᵉ mois de grossesse. Il allie un massage relaxant de la nuque et des épaules, des manœuvres délicates et drainantes sur le visage, et des actifs hydratants et apaisants adaptés aux peaux sensibles de cette période.",
              "La peau est intensément hydratée et apaisée, les traits se détendent, le teint retrouve éclat et fraîcheur : un moment cocooning, en toute sécurité pour la future maman.",
            ],
          },
          {
            id: 460,
            title: "Soin Human `00:55`",
            image: "soin-human-visage-homme",
            price: 65,
            bookingUrl: book(2743079),
            description: [
              "Un soin visage sur-mesure pour hommes, incluant un massage du dos relaxant et un modelage facial aux balles de massage. Il apaise, hydrate, purifie ou lutte contre les signes de l'âge selon les besoins de la peau masculine.",
            ],
          },
          {
            id: 470,
            title: "Photorajeunissement `00:45`",
            price: 80,
            bookingUrl: book(2743177),
            description: [
              "Soin anti-âge global qui améliore l'éclat, lisse le grain de peau, atténue taches et rides grâce à la lumière pulsée.",
              "`FORFAIT` 6 séances : `400 €` · " + lien("Réserver le forfait", 2743178),
            ],
          },
          {
            id: 250,
            title: "Massage Traditionnel Indien du Visage `00:30`",
            image: "MODG_indien",
            price: 39,
            more: true,
            bookingUrl: book(2743094),
            description: [
              "Massage ancestral venant du Kerala. Des techniques anti-âge au massage crânien, il permet d'évacuer la fatigue et de lâcher prise.",
            ],
          },
          {
            id: 480,
            title: "Rituel Éclat Coréen `00:30`",
            image: "rituel-eclat-coreen",
            price: 35,
            more: true,
            bookingUrl: book(2743156),
            description: [
              "L'expérience K-Beauty : inspiré des rituels iconiques coréens, ce soin vous plonge dans l'univers des cosmétiques coréens, textures sensorielles et actifs puissants, pour révéler une peau plus saine, lumineuse et parfaitement équilibrée.",
              "Démaquillage doux, masque nettoyant hydratant & éclat, sérum multivitaminé, soin contour des yeux anti-fatigue et crème de jour multivitaminée, avec un massage crânien relaxant pendant la pose du masque.",
            ],
          },
          {
            id: 490,
            title: "Soin Éclat Express `00:35`",
            price: 35,
            // Plus sur Kalendes (31 décembre 2026) : pas de lien de réservation.
            description: [
              "35 minutes de soin pour une pause bien-être axée détente, résultat et efficacité, avec une boisson beauté bio offerte. Ce soin se réserve avec une autre prestation.",
            ],
          },
          {
            id: 350,
            title: "Soin du Regard Flash `00:15`",
            image: "soin-regard-flash",
            price: 18,
            more: true,
            bookingUrl: book(2743084),
            description: [
              "Un soin flash qui illumine, apaise et rafraîchit le contour de l'œil en 15 minutes. Ce soin se réalise pendant une épilation ou un soin du corps.",
            ],
          },
          {
            id: 500,
            title: "Yoga Lips `00:10`",
            price: 18,
            // Plus sur Kalendes (31 décembre 2026) : pas de lien de réservation.
            description: [
              "Le soin flash du contour des lèvres : massage ciblé et exercices inspirés du yoga du visage pour hydrater, repulper et raffermir naturellement, sans injection.",
            ],
          },
          // À CONFIRMER : les soins ci-dessous ne figurent plus dans Kalendes.
          {
            id: 100,
            title: "Les Soins Absolus `01:10`",
            price: 89,
            more: true,
            description: [
              "À chaque début de soin, un diagnostic de peau est réalisé afin d'établir le soin le plus adapté à votre degré de maturité de peau :",
              "`LE STIMULANT` Effets des carences hormonales de la ménopause sur la peau. Débuts des effets et/ou pré-ménopause Signes de l’âge assez peu marqués, diagnostic révélant une peau mature préservée.",
              "`LE RÉPARATEUR` Peau marquée par les effets des carences hormonales de la ménopause. Signes de l’âge accentués, diagnostic révélant une peau mature fragilisée.",
              "`LE REVITALISANT` Peau très marquée par les effets de la ménopause Signes de l’âge très visibles, diagnostic révélant une peau mature carencée.",
            ],
          },
          {
            id: 150,
            title: "Soin Primordial `01:00`",
            price: 79,
            description: [
              "Manque d'éclat et apparition de premières rides. Soin complet tout en un pour une peau régénérée et défatiguée.",
            ],
          },
          {
            id: 200,
            title: "Soin Précision `00:50`",
            price: 59,
            more: true,
            description: [
              "Soin visage 100% sur mesure, pouvant répondre à un ou plusieurs objectifs : détox, hydratation, nutrition, éclat, tiraillements et tâches pigmentaires.",
            ],
          },
          {
            id: 400,
            title: "Abonnement annuel soin visage `01:15`",
            image: "soinvisageannuel",
            price: 960,
            description: [
              "Profitez d’un abonnement de soin visage à l’année. 1 heure de soin visage par mois à 80€ au lieu de 89€, personnalisé en fonction de l’état de votre peau au moment du soin.",
            ],
          },
        ],
      },
      {
        id: 120,
        title: "Head Spa",
        image: "HEAD_0",
        description: [
          "Inspiré des traditions japonaises, un rituel du visage et du cuir chevelu où chaque geste est pensé pour favoriser le lâcher-prise.",
        ],
        benefits: [
          {
            id: 50,
            title: "Head Spa Japonais, Rituel Signature `01:30`",
            image: "HEAD_0",
            price: 120,
            more: true,
            bookingUrl: book(3033590),
            description: [
              "Inspiré des traditions japonaises, ce rituel vous invite à vivre une véritable parenthèse de bien-être où chaque geste est pensé pour favoriser le lâcher-prise.",
              "Le voyage débute par un soin du visage personnalisé, précédé d'un massage d'accueil des épaules et de la nuque, puis se prolonge par un massage relaxant du visage et du cuir chevelu.",
              "Place ensuite au rituel Head Spa : un double shampooing, un gommage du cuir chevelu, une infusion de plantes délicatement versée sur les cheveux et un soin capillaire sous vapeur. Pendant ce temps de détente, profitez d'un massage des mains, des bras et des épaules, avant de conclure cette expérience par les dernières étapes du rituel.",
              "*Le coiffage n'est pas inclus. Un sèche-cheveux est mis à votre disposition à la fin du soin.*",
            ],
          },
        ],
      },
      {
        id: 150,
        title: "Rituels Corps",
        image: "RICO_0",
        description: [
          "Découvrez les différentes destinations de nos voyages bien-être. Un moment d'évasion unique.",
        ],
        benefits: [
          {
            id: 100,
            title: "Rite du Hammam `01:45`",
            image: "RICO_rite_hammam",
            price: 120,
            more: true,
            bookingUrl: book(2743049),
            description: [
              "Relaxation dans le hammam. L'exfoliation traditionnelle au savon noir avec gant de kessa se fait ensuite pour débarrasser les cellules mortes. Puis le modelage Oriental est pratiqué avec le nectar de beauté enrichi notamment à l'huile d'argan, pour relaxer le corps purifié.",
            ],
          },
          {
            id: 150,
            title: "Rituel Sabi Sabi en Terre d'Afrique `01:45`",
            image: "RICO_sabi_sabi",
            price: 130,
            more: true,
            bookingUrl: book(2743050),
            description: [
              "Les 3 produits de ce rituel sont certifiés Bio COSMOS ORGANIC. Les graines de baobab du gommage éliminent impuretés et cellules mortes, permettant ainsi à la peau d’absorber les bienfaits des huiles essentielles relaxantes lors de la phase d'enveloppement. Puis, le bien-être physique et psychique est optimisé lors du modelage Africain Sabi Sabi pratiqué avec le nectar aux plantes d'Afrique.",
            ],
          },
          {
            id: 200,
            title: "Croisière bien‑être en Polynésie `01:45`",
            image: "RICO_polynesie",
            price: 130,
            more: true,
            bookingUrl: book(2743051),
            description: [
              "Ce rituel aux senteurs divines de monoï, mangue et frangipanier démarre par une exfoliation en douceur au sable fin de Bora Bora, puis se prolonge par une sieste de bien-être tropicale au beurre de mangue, extrêmement relaxante pour les tensions physiques et pour l'esprit, mais aussi nourrissante pour la peau. Enfin le modelage Polynésien Sweet Lomi, très ressourçant, est pratiqué avec le nectar de beauté à la fleur de frangipanier.",
            ],
          },
          {
            id: 250,
            title: "Rite Holistic en Amazonie `01:45`",
            image: "RICO_amazonie",
            price: 130,
            more: true,
            bookingUrl: book(2743052),
            description: [
              "Le sucre roux du gommage, mélangé à l'huile de noix du Brésil, fond sur la peau pour éliminer les cellules mortes et préparer l'épiderme à recevoir l'enveloppement anti-stress à l'acérola. Puis le modelage holistic au bambou, intégrant des manœuvres drainantes, est pratiqué avec le nectar aux effluves raffinées et fruitées de mangue et fruit de la passion, pour un corps relâché et très léger !",
            ],
          },
          {
            id: 260,
            title: "Célébration Japonaise `01:00`",
            image: "celebration_japonaise",
            price: 75,
            more: true,
            bookingUrl: book(2743058),
            description: [
              "Ce rituel zen spécifique du dos démarre avec un gommage salé aux graines de sésame et lemongrass, puis se prolonge par la douceur nourrissante et harmonisante d’un enveloppement chaud très cocooning, au beurre de karité parfumé au jasmin. Le soin se termine par le massage impérial japonais du dos afin d’équilibrer le corps et l’esprit pour un moment de plénitude absolue.",
            ],
          },
          {
            id: 270,
            title: "Sauna Japonais `00:30`",
            image: "sauna-japonais-dome",
            price: 35,
            more: true,
            bookingUrl: book(2743057),
            description: [
              "Le sauna infrarouge est depuis toujours apprécié des Japonais pour ses vertus apaisantes et détoxifiantes. Comme le soleil, les deux dômes du sauna et le matelas chauffant génèrent des infrarouges longs, sans rayons UV. Pour des résultats optimaux, plusieurs séances sont recommandées, idéalement 2 fois par semaine. Recommandé pour :",
              "`DETOX` Élimination des toxines et métaux lourds, jusqu'à 4 fois plus qu'un sauna traditionnel",
              "`AMINCISSANT` Perte de 600 calories par séance, meilleure qualité de peau, perte de centimètres",
              "`RELAXANT` Amélioration du sommeil, récupération musculaire.",
              "*Contre-indications : pacemaker, insuffisance cardiaque, grossesse, cancer en évolution, épilepsie, sclérose en plaques, maux de tête et migraines importantes, implants métalliques chirurgicaux, maladies inflammatoires actives, hémophilie, problèmes veineux et phlébites.*",
            ],
          },
          {
            id: 280,
            // Pas réservable en ligne (pas de bookingUrl) : par téléphone ou à l'institut.
            title: "Cure de Sauna Japonais",
            image: "abonnementsauna",
            price: 350,
            description: [
              "12 séances de sauna japonais de 30 minutes, dont 2 offertes.",
              "Pour des résultats optimaux, plusieurs séances sont recommandées, idéalement 2 fois par semaine : la cure vous permet d'en profiter pleinement, à votre rythme.",
            ],
          },
          {
            id: 300,
            title: "Hammam `00:30`",
            image: "RICO_hammam",
            price: 35,
            more: true,
            bookingUrl: book(2743053),
            description: [
              "Lâcher prise dans une vapeur enveloppante aux huiles essentielles. Un moment de détente pure qui purifie la peau, libère les tensions et stimule les sens grâce à l'aromathérapie. Peut être associé à un massage bien-être pour une expérience encore plus complète.",
              "Privatisable jusqu'à 3 personnes pour un instant de bien-être partagé.",
              "*Déconseillé aux femmes enceintes et en cas de maladies cardiovasculaires, troubles respiratoires, affections cutanées, fièvre ou symptômes grippaux.*",
            ],
          },
          {
            id: 310,
            title: "Hammam Duo `00:30`",
            image: "RICO_spa",
            price: 35,
            bookingUrl: book(2743165),
            description: [
              "Une parenthèse à partager dans la chaleur enveloppante du hammam. Pendant 30 minutes, la vapeur douce détend les muscles, libère les tensions et purifie la peau en profondeur.",
            ],
          },
        ],
      },
      {
        id: 200,
        title: "Modelages",
        image: "MODG_0",
        description: [
          "Relaxant, drainant, décontractant... Découvrez les différents modelages corps et/ou visage.",
        ],
        benefits: [
          {
            id: 50,
            // Pas réservable en ligne (pas de bookingUrl) : par téléphone ou à l'institut.
            title: "Passeport",
            image: "passeport",
            price: 320,
            description: [
              "Avec votre passeport, profitez de 5 massages d'une heure au choix, valables pendant 1 an.",
              "Une détente sur mesure : vous choisissez parmi nos massages selon vos besoins et vos envies, et vous prenez soin de vous à votre rythme, tout au long de l'année.",
            ],
          },
          {
            id: 100,
            title: "Tour du Monde en 90 min `01:30`",
            image: "MODG_tour_du_monde",
            price: 115,
            bookingUrl: book(2743088),
            description: [
              "Modelage signature corps et visage, alliant plusieurs techniques de modelage du monde.",
            ],
          },
          {
            id: 150,
            title: "Modelage Polynésien `01:00`",
            image: "MODG_polynesien",
            price: 80,
            more: true,
            bookingUrl: book(2743089),
            description: [
              "Modelage relaxant, enveloppant suivant le rythme des vagues, procure une douce sensation de détente profonde, et de lâcher prise absolu..",
            ],
          },
          {
            id: 200,
            title: "Modelage Oriental `01:00`",
            image: "MODG_oriental",
            price: 80,
            bookingUrl: book(2743090),
            description: [
              "Modelage dont les mouvements sont inspirés de la danse orientale.",
            ],
          },
          {
            id: 250,
            title: "Modelage Africain `01:00`",
            image: "MODG_sabi_sabi",
            price: 80,
            more: true,
            bookingUrl: book(2743091),
            description: [
              "Ce modelage draine en profondeur et relance la circulation sanguine et lymphatique. Il raffermit la peau, chasse les tensions musculaires, stimule l’énergie du corps, les sens et l'esprit...",
            ],
          },
          {
            id: 300,
            title: "Modelage Holistic au Bambou `01:00`",
            image: "MODG_bambou",
            price: 80,
            more: true,
            bookingUrl: book(2743092),
            description: [
              "Modelage décontractant, défatiguant apporte légèreté, notamment au niveau des jambes avec les manœuvres drainantes effectuées avec le bambou.",
            ],
          },
          {
            id: 350,
            title: "Escale Bien‑être `00:30`",
            image: "MODG_escale",
            price: 45,
            bookingUrl: book(2743093),
            description: [
              "Modelage signature relaxant du dos.",
            ],
          },
          {
            id: 400,
            title: "Massage Traditionnel Indien du Visage `00:30`",
            image: "MODG_indien",
            price: 39,
            more: true,
            bookingUrl: book(2743094),
            description: [
              "Massage ancestral venant du Kerala. Des techniques anti-âge au massage crânien, il permet d'évacuer la fatigue et de lâcher prise.",
            ],
          },
          // À CONFIRMER : les deux soins ci-dessous ne figurent plus dans Kalendes.
          {
            id: 450,
            title: "Escale Japonaise `00:45`",
            image: "escalejaponaise",
            price: 60,
            more: true,
            description: [
              "Besoin de sérénité ? Profitez d’un massage du ventre pour retrouver du bien-être et un équilibre psychique. Ce soin est suivi de 30 minutes de sauna japonais pour favoriser la relaxation.",
            ],
          },
          {
            id: 500,
            title: "Eté Indien `00:45`",
            image: "eteindien",
            price: 50,
            description: [
              "Relaxez vous dans le sauna dôme en profitant du massage traditionnel indien du visage pour un total lâcher prise.",
            ],
          },
        ],
      },
      {
        id: 220,
        title: "Soins Minceur",
        image: "SNMC_0",
        description: [
          "Notre méthode vous accompagne en douceur vers la réussite de vos objectifs, avec un programme entièrement personnalisé selon votre morphologie, vos habitudes et vos besoins.",
        ],
        benefits: [
          {
            id: 100,
            title: "Bilan Minceur + Séance d'Essai `01:30`",
            image: "SNMC_bilan",
            price: 50,
            more: true,
            bookingUrl: book(2743137),
            description: [
              "Avant de débuter votre cure Minceur Expert, un bilan corporel complet est réalisé afin d’analyser précisément votre morphologie et vos besoins. Ce diagnostic personnalisé permet d’établir un programme minceur sur-mesure, optimisant ainsi vos résultats.",
              "**CURE MINCEUR PERSONNALISÉE** : *Prix et nombre de séances à prévoir en fonction du bilan minceur.*",
            ],
          },
          {
            id: 150,
            title: "Madérothérapie Séance unique Ventre ou Jambes `01:00`",
            image: "maderotherapie",
            price: 95,
            more: true,
            bookingUrl: book(2743143),
            description: [
              "Massage profond et précis utilisant des outils en bois spécialement conçus pour stimuler la circulation lymphatique, déloger les amas graisseux et remodeler la silhouette. Cette technique active le drainage naturel, améliore la fermeté de la peau et aide à réduire visiblement les capitons sur le ventre ou les jambes.",
            ],
          },
          {
            id: 200,
            title: "Bioslimming Active Wrap `01:00`",
            image: "bioslimming",
            price: 95,
            more: true,
            bookingUrl: book(2743144),
            description: [
              "Enveloppement amincissant innovant combinant extraits de plantes, caféine, huiles essentielles et agents thermiques chaud/froid. Il stimule la microcirculation, cible la cellulite et les graisses, tout en raffermissant la peau. Résultats visibles dès la 1ʳᵉ séance, avec un effet revitalisant et un soulagement des jambes lourdes.",
            ],
          },
          {
            id: 250,
            title: "Soin Jambes Légères `00:45`",
            image: "soin-jambes-legeres",
            price: 60,
            bookingUrl: book(2743145),
            description: [
              "Rafraîchir, alléger et stimuler les jambes lourdes : un soin idéal lors des fortes chaleurs, possible aussi en cure. Contient des huiles essentielles : déconseillé aux femmes enceintes et allaitantes.",
            ],
          },
          {
            id: 300,
            title: "Modelage D-TOX, Drainage Énergétique `01:30`",
            image: "modelage-detox-drainage-energetique",
            price: 110,
            bookingUrl: book(2743146),
            description: [
              "Soin holistique associant techniques manuelles, huiles naturelles et outils ancestraux pour stimuler les circulations sanguine, lymphatique et énergétique. Il favorise l’élimination des toxines, affine la silhouette, lisse la peau et procure une profonde sensation de bien-être corps-esprit.",
            ],
          },
        ],
      },
      {
        id: 250,
        title: "Soins Enfants\net Adolescents",
        image: "SEEA_0",
        description: [
          "Des soins adaptés aux peaux jeunes et sensibles des enfants, à partir de 6 ans.",
        ],
        benefits: [
          {
            id: 100,
            title: "Ma Mini‑escale Bien‑être `00:20`",
            image: "SEEA_escale",
            price: 28,
            bookingUrl: book(2743129),
            description: [
              "Modelage en douceur du dos, pour les enfants à partir de 6 ans.",
            ],
          },
          {
            id: 150,
            title: "Soin du Dos Anti‑stress `01:00`",
            image: "SEEA_dos",
            price: 60,
            more: true,
            bookingUrl: book(2743130),
            description: [
              "Soin du dos recommandé à partir de 12 ans, ce soin permet de détoxifier la peau en douceur avec un gommage et un enveloppement doux adapté à votre peau. Le soin se termine par un modelage du dos relaxant idéal lors de périodes stressantes comme les examens ou le passage en classe supérieure. Ce soin est également adapté pour les pré-adultes, qui passent leurs derniers diplômes avant de rentrer dans la vie active.",
            ],
          },
          {
            id: 250,
            title: "Soin Visage Bio-Actif Purifiant `00:55`",
            image: "soin-visage-purifiant-adolescent",
            price: 58,
            more: true,
            bookingUrl: book(2743133),
            description: [
              "Un soin purifiant en douceur spécialement conçu pour les peaux jeunes à partir de 12 ans. Un nettoyage en profondeur qui désincruste, resserre les pores et atténue les imperfections : la peau est visiblement plus nette, plus lisse, sans être agressée. L’occasion d’adopter les bons gestes pour prendre soin de sa peau dès l’adolescence.",
            ],
          },
          {
            id: 300,
            title: "Sauna Japonais `00:20`",
            image: "sauna-japonais-dome",
            price: 28,
            bookingUrl: book(2743132),
            description: [
              "Améliore le sommeil et réduit le stress.",
            ],
          },
        ],
      },
      {
        id: 260,
        title: "Beauté\ndu Regard",
        image: "BTRG_0",
        description: [
          "Cils, Sourcils, soin contours des yeux, découvrez tous nos soins pour avoir un regard de biche.",
        ],
        benefits: [
          {
            id: 100,
            title: "Soin du Regard Flash `00:15`",
            image: "soin-regard-flash",
            price: 18,
            more: true,
            bookingUrl: book(2743084),
            description: [
              "Un soin flash qui illumine, apaise et rafraîchit le contour de l’œil en 15 minutes. Ce soin se réalise pendant une épilation ou un soin du corps.",
            ],
          },
          {
            id: 150,
            title: "Réhaussement Cils `01:00`",
            image: "BTRG_rehaussement",
            price: 60,
            more: true,
            bookingUrl: book(2743082),
            description: [
              "Offrez à vos cils un effet naturellement recourbé et élégant grâce au rehaussement de cils, pour un regard ouvert et éclatant sans maquillage quotidien. Ce soin durable vous apporte un effet lifté et naturel. Merci de venir sans maquillage pour garantir la tenue de la prestation.",
              "`+15 min` · `10€` en supplément pour\nun réhaussement de cils **avec teinture** · " + lien("Réserver avec teinture", 2743086),
            ],
          },
          {
            id: 200,
            title: "Brow Lift `01:00`",
            image: "BTRG_brown",
            price: 60,
            more: true,
            bookingUrl: book(2743085),
            description: [
              "Sublimez vos sourcils avec un effet structuré et naturel grâce au Brow Lift réalisé avec les produits de la marque Misencil. Ce soin rehausse et fixe les poils pour un résultat durable, idéal pour redéfinir votre regard. Pour un effet optimal, merci de venir démaquillée.",
              "`+15 min` en supplément pour\nun brow lift **avec teinture** · " + lien("Réserver avec teinture", 2743087),
            ],
          },
          {
            id: 250,
            title: "Teinture Cils\nou Sourcils `00:30`",
            image: "BTRG_teinture",
            price: 25,
            bookingUrl: book(2743083),
            description: [
              "Couleur adaptée en fonction de l’harmonie de votre visage. Masque contour des yeux inclus.",
              "Le bouton réserve la teinture des cils. " + lien("Réserver la teinture des sourcils", 2743081),
              "*Un test allergie est nécessaire 24 heures avant le rendez-vous, et les cils ne doivent pas avoir été maquillés dans les 24 heures.*",
            ],
          },
        ],
      },
      {
        id: 270,
        title: "Maquillage",
        image: "MAQU_0",
        description: [
          "Retrouvez toutes nos prestations pour vous mettre en valeur à toutes occasions avec le maquillage de la marque française 1944 Paris.",
        ],
        benefits: [
          {
            id: 100,
            title: "Maquillage Flash `00:10`",
            image: "MAQU_flash",
            price: 15,
            bookingUrl: book(2743147),
            description: [
              "Profitez d’une remise en beauté après votre soin.",
            ],
          },
          {
            id: 150,
            title: "Maquillage Jour `00:30`",
            image: "MAQU_jour",
            price: 25,
            bookingUrl: book(2743148),
            description: [
              "Prestation comprenant maquillage léger et naturel du teint, des yeux et de la bouche.",
            ],
          },
          {
            id: 200,
            title: "Maquillage Soirée `00:45`",
            image: "MAQU_soiree",
            price: 40,
            bookingUrl: book(2743149),
            description: [
              "Maquillage personnalisé en fonction de vos habitudes, tenue et de votre soirée.",
            ],
          },
          {
            id: 250,
            title: "Maquillage Mariage `FORFAIT`",
            image: "MAQU_0",
            price: 85,
            bookingUrl: book(2743150),
            description: [
              "Pour une mise en beauté sur mesure le jour J : un essai maquillage (environ 45 min à 1 h) puis le maquillage du jour du mariage. Toute prestation réalisée en dehors de l’institut fait l’objet d’un devis personnalisé.",
            ],
          },
        ],
      },
      {
        id: 280,
        title: "Soin des Mains\net des Pieds",
        image: "SOMP_0",
        description: [
          "Découvrez toutes nos prestations pour chouchouter et embellir vos mains et vos pieds.",
        ],
        benefits: [
          {
            id: 150,
            title: "Soin des Mains `00:45`",
            image: "SOMP_mains",
            price: 50,
            bookingUrl: book(2743121),
            description: [
              "Véritable soin des mains avec mise en forme de vos ongles, gommage, masque et massage des mains.",
            ],
          },
          {
            id: 200,
            title: "Soin des Pieds\nAnti-callosités `01:00`",
            image: "SOMP_anti",
            price: 60,
            bookingUrl: book(2743122),
            description: [
              "Un soin complet pour des pieds lisses et revitalisés : masque ciblé pour éliminer les callosités, suivi d’un modelage relaxant pour une sensation de légèreté immédiate.",
            ],
          },
          {
            id: 250,
            title: "Vernis semi-permanent\nMains ou Pieds `00:30`",
            image: "SOMP_vernis",
            price: 35,
            more: true,
            bookingUrl: book(2743123),
            description: [
              "Une pose impeccable de vernis semi-permanent avec la marque 1944 Paris, vegan, sans HEMA, Di-HEMA ni TPO, pour respecter au maximum vos ongles. Brillance et tenue parfaite jusqu’à 3 semaines. Un large choix de couleurs vous attend à l’institut.",
              "Le bouton réserve la pose sur les mains. " + lien("Réserver la pose sur les pieds", 2743124),
            ],
          },
          {
            id: 300,
            title: "Vernis semi-permanent French `00:45`",
            image: "vernis-semi-permanent-french-1944-paris",
            price: 40,
            bookingUrl: book(2743128),
            description: [
              "La version chic et intemporelle du vernis semi-permanent, réalisée avec les produits 1944 Paris, vegan et formulés sans HEMA, Di-HEMA ni TPO.",
            ],
          },
          {
            id: 350,
            title: "Dépose de Vernis semi-permanent `00:30`",
            price: 15,
            bookingUrl: book(2743125),
            description: [
              "Retrait en douceur d’un vernis semi-permanent posé à l’institut.",
              "`30 €` avec soin de l’ongle et des cuticules · " + lien("Réserver", 2743126),
              "`30 €` pour un vernis posé ailleurs (jusqu’à 1 h) · " + lien("Réserver", 2743127),
            ],
          },
        ],
      },
      {
        id: 300,
        title: "Les Épilations",
        image: "EPIL_0",
        description: [
          "Toutes nos épilations sont adaptées aux peaux sensibles. Nos cires contiennent de la résine de pin et du beurre de karité.",
        ],
        benefits: [
          {
            id: 100,
            title: "Sourcils",
            price: 15,
            bookingUrl: book(2743098),
            description: [
              "Épilation à la cire et à la pince, crème spécifique contour des yeux et mise en beauté.",
            ],
          },
          {
            id: 200,
            title: "Lèvre Supérieure",
            price: 10,
            bookingUrl: book(2743100),
          },
          {
            id: 250,
            title: "Visage",
            price: 20,
            bookingUrl: book(2743101),
          },
          {
            id: 300,
            title: "Aisselles",
            price: 13,
            bookingUrl: book(2743102),
          },
          {
            id: 350,
            title: "Demi-jambes",
            price: 22,
            bookingUrl: book(2743103),
          },
          {
            id: 375,
            title: "Cuisses",
            price: 20,
            bookingUrl: book(2743110),
          },
          {
            id: 400,
            title: "Jambes Entières",
            price: 30,
            bookingUrl: book(2743104),
          },
          {
            id: 450,
            title: "Maillot Classique",
            price: 16,
            bookingUrl: book(2743105),
          },
          {
            id: 500,
            title: "Maillot Échancré ou Brésilien",
            price: 20,
            bookingUrl: book(2743106),
          },
          {
            id: 550,
            title: "Maillot Semi-intégral ou Intégral",
            price: 32,
            bookingUrl: book(2743107),
            description: ["Le bouton réserve le semi-intégral. " + lien("Réserver l’intégral", 2743109)],
          },
          {
            id: 600,
            title: "Bras",
            price: 20,
            bookingUrl: book(2743108),
          },
          {
            id: 650,
            title: "Dos ou Torse",
            price: 30,
            bookingUrl: book(2743136),
            description: ["Le bouton réserve le dos. " + lien("Réserver le torse", 2743135)],
          },
          {
            id: 660,
            title: "Gommage du Dos",
            price: 26,
            bookingUrl: book(2743134),
          },
          {
            id: 700,
            title: "Sourcils & Lèvres `FORFAIT`",
            price: 18,
            bookingUrl: book(2743111),
          },
          {
            id: 720,
            title: "Sourcils ou Lèvres & Soin du Regard Flash `FORFAIT`",
            price: 28,
            bookingUrl: book(2743119),
          },
          {
            id: 730,
            title: "Sourcils & Lèvres & Soin du Regard Flash `FORFAIT`",
            price: 36,
            bookingUrl: book(2743118),
          },
          {
            id: 750,
            title: "Demi-jambes & Maillot & Aisselles `FORFAIT`",
            price: 40,
            bookingUrl: book(2743112),
            description: [
              "`48€` avec un maillot échancré ou brésilien · " + lien("Réserver", 2743114),
              "`58€` avec un maillot semi-intégral ou intégral · " + lien("Réserver", 2743115),
            ],
          },
          {
            id: 800,
            title: "Jambes Entières & Maillot & Aisselles `FORFAIT`",
            price: 48,
            bookingUrl: book(2743113),
            description: [
              "`57€` avec un maillot échancré ou brésilien · " + lien("Réserver", 2743116),
              "`67€` avec un maillot semi-intégral ou intégral · " + lien("Réserver", 2743117),
            ],
          },
          // À CONFIRMER : ne figure plus dans Kalendes.
          {
            id: 150,
            title: "Sourcils Création de Ligne",
            price: 15,
            description: [
              "Après avoir pris les mesures de vos sourcils, nous épilons à la cire et à la pince les sourcils pour leurs redonner une ligne. Cette prestation permet d'embellir le regard et de corriger l'asymétrie de vos sourcils.",
            ],
          },
        ],
      },
      {
        id: 310,
        title: "Épilation\nDéfinitive IPL",
        image: "IPL_0",
        description: [
          "L'épilation définitive à la lumière pulsée (IPL). La première visite commence par un diagnostic et un test flash. Prix à la séance, forfaits disponibles.",
        ],
        benefits: [
          {
            id: 50,
            title: "Diagnostic & Test Flash `00:45`",
            price: 20,
            bookingUrl: book(2743176),
            description: [
              "Votre première visite, avant de commencer l'épilation définitive : nous faisons le point ensemble pour vérifier que la lumière pulsée vous convient et préparer des séances adaptées à votre peau.",
              "Nous regardons votre type de peau (phototype), la couleur et la nature de vos poils, vos antécédents de santé et vos traitements éventuels.",
              "Un test flash est ensuite réalisé sur une petite zone, pour observer la réaction de votre peau et ajuster les réglages de l'appareil.",
              "Vous repartez avec une estimation du nombre de séances pour chaque zone, et les conseils à suivre avant et après les séances.",
            ],
          },
          {
            id: 100,
            title: "Lèvre Supérieure",
            price: 30,
            bookingUrl: book(2743166),
          },
          {
            id: 150,
            title: "Menton",
            price: 30,
            bookingUrl: book(2743167),
          },
          {
            id: 200,
            title: "Aisselles",
            price: 40,
            bookingUrl: book(2743168),
            description: ["Forfait : `280€`"],
          },
          {
            id: 250,
            title: "Maillot Simple",
            price: 60,
            bookingUrl: book(2743169),
            description: ["Forfait : `420€`"],
          },
          {
            id: 300,
            title: "Maillot Échancré",
            price: 100,
            bookingUrl: book(2743170),
            description: ["Forfait : `700€`"],
          },
          {
            id: 350,
            title: "Maillot Semi-intégral ou Intégral",
            price: 120,
            bookingUrl: book(2743171),
            description: ["Forfait : `840€`"],
          },
          {
            id: 400,
            title: "Demi-jambes",
            price: 120,
            bookingUrl: book(2743172),
            description: ["Forfait : `820€`"],
          },
          {
            id: 450,
            title: "Jambes Entières",
            price: 200,
            bookingUrl: book(2743173),
            description: ["Forfait : `1 400€`"],
          },
          {
            id: 500,
            title: "Bras",
            price: 100,
            bookingUrl: book(2743174),
            description: ["Forfait : `700€`"],
          },
          {
            id: 550,
            title: "Dos ou Torse",
            price: 140,
            bookingUrl: book(2743175),
            description: ["Forfait : `980€`"],
          },
        ],
      },
    ],
  },
};
