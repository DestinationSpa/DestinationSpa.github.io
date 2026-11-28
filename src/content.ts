import type { Content } from "./types";

// Tout le contenu du site est ici.
// La forme attendue de chaque champ est décrite dans types.ts.

// Réservation et cartes cadeaux : Kalendes, intégré au site (voir src/kalendes.ts).
// Phase de test : les boutons passent d'abord par la page de choix des réglages.
// Une fois les réglages choisis, remplacer "/reserver/reglages/" par "/reserver/".
const BOOKING = "/reserver/reglages/";
const GIFT_CARDS = `${BOOKING}?pageAtStart=gift`;

export const content: Content = {
  home: {
    title: "Destination Spa",
    subtitle: "Institut de Beauté & Spa à Beautiran",
    note: `[Offrez-vous une expérience bien-être](${GIFT_CARDS})\n[inoubliable avec nos billets cadeaux !](${GIFT_CARDS})`,
  },

  bookingUrl: BOOKING,

  introduction: {
    title: "L'Institut",
    text: [
      "__*Marine*, esthéticienne et fondatrice__\n__de *Destination Spa*__",
      "Après plusieurs expériences en tant que spa praticienne et esthéticienne, j'ai pu réaliser mon souhait de créer un centre de beauté où le bien-être est au cœur des priorités afin que chaque personne reparte avec le sourire.",
      "*Destination Spa* est un institut de beauté et Spa proposant des moments de détente au hammam, des voyages bien-être de 30 minutes à 1 heure 45 avec différentes destinations comme l'Inde, la Polynésie, l'Afrique, l'Amazonie et l'Orient. Également, des soins esthétiques comme des soins du visage bio spécialisés dans le vieillissement cutanés et des peaux ménopausées, des soins enfants et adolescents, du maquillage pour toutes occasions et des épilations.",
      "Également **experte en minceur personnalisée** et formée à la **madérothérapie**, je saurai vous accompagner avec un programme de soin minceur.",
      "Chaque personne est unique ! Un diagnostic sera réalisé ensemble afin d'apporter des conseils personnalisés.",
      "Retrouvez dans votre institut de beauté, des produits naturels et/ou biologiques, de fabrication Française. Tous ont été sélectionnés pour leur efficacité et les engagements des marques partenaires.",
      "Réservez-vous un moment de détente entre les mains de votre esthéticienne diplômée d'état et passionnée par son métier.",
    ],
    images: [
      "PRES_logo",
      "PRES_marine",
      "PRES_accueil",
      "PRES_cabine_soin",
      "PRES_salle_attente",
      "PRES_hammam",
    ],
  },

  infos: {
    title: "Horaires & Contacts",
    hours: {
      lundi: null,
      mardi: ["09h30", "19h00"],
      mercredi: ["09h30", "19h00"],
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
      mapsUrl: "https://maps.google.com/maps?ll=44.700089783530224,-0.4500258189318575&q=destination+spa+beautiran+france",
      coordinates: [44.700089783530224, -0.4500258189318575],
      socials: {
        facebook: "https://facebook.com/DestinationSpa.InstitutdeBeaute",
        instagram: "https://instagram.com/destinationspa33",
      },
    },
  },

  benefits: {
    title: "Les Soins",
    categories: [
      {
        id: 100,
        title: "Soins du Visage Bio",
        image: "SVGE_0",
        description: [
          "Soins du visage bio, avec la marque *Ekia*, l'experte des peaux ménopausées. Personnalisables car aucune peau ne ressemble à la vôtre.",
        ],
        benefits: [
          {
            id: 50,
            title: "Soin Signature `02:00`",
            image: "soin_signature",
            price: 120,
            more: true,
            description: [
              "Ce soin unique vous offre une prise en charge globale pour un bien-être absolu. Plonger vos pieds dans un bain aux huiles essentielles anti-stress, poursuivez votre chemin avec un nettoyage du visage adapté à votre maturité de peau, relâchez tous vos muscles du visage avec le massage Absolu Lift, terminez votre voyage par un masque crème 100 % sur mesure. Votre peau sera apaisée, raffermie et réhydratée.",
            ],
          },
          {
            id: 100,
            title: "Les Soins Absolus `01:10`",
            image: "SVGE_absolu",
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
            title: "Soin Primordial `01:00`",
            image: "SVGE_primordial",
            price: 79,
            description: [
              "Manque d'éclat et apparition de premières rides. Soin complet tout en un pour une peau régénérée et défatiguée.",
            ],
          },
          {
            id: 200,
            title: "Soin Précision `00:50`",
            image: "SVGE_detox",
            price: 59,
            more: true,
            description: [
              "Soin visage 100% sur mesure, pouvant répondre à un ou plusieurs objectifs : détox, hydation, nutrition, éclat, tiraillements et tâches pigmentaires.",
            ],
          },
          {
            id: 225,
            title: "Absolu lift `01:00`",
            image: "absolu_lift",
            price: 89,
            more: true,
            description: [
              "Massage facialiste du visage permettant de redonner éclat, fermeté et jeunesse à votre peau. Grâce à un travail en profondeur des muscles faciaux, ce soin permet de définir l'ovale du visage, de mettre en valeur les pommettes, d'élargir le regard et d'atténuer les rides.",
            ],
          },
          {
            id: 250,
            title: "Massage Traditionnel Indien du Visage `00:30`",
            image: "SVGE_indien",
            price: 39,
            more: true,
            description: [
              "Massage ancestral venant du Kerala. Des techniques anti-âge au massage crânien, il permet d'évacuer la fatigue et de lâcher prise.",
            ],
          },
          {
            id: 275,
            title: "Méthode coréenne `00:45`",
            image: "methodecoreenne",
            price: 66,
            description: [
              "Inspiré des rituels beauté coréen, votre peau retrouvera son éclat, et une hydratation optimale pour un effet plumping immédiat.",
            ],
          },
          {
            id: 300,
            title: "Soin Défatiguant Express `00:20`",
            image: "SVGE_express",
            price: 29,
            more: true,
            description: [
              "Soin du visage express coup d'éclat, permettant de retrouver une peau en plein forme et une mine éclatante avec un gommage au pépins de kiwi et un masque super vitaminé à base de guarana.",
            ],
          },
          {
            id: 350,
            title: "Soin du Regard Flash `00:15`",
            image: "SVGE_flash",
            price: 15,
            more: true,
            description: [
              "Un soin flash qui illumine, apaise et rafraichit le contour de l’œil en 15 minutes. Ce soin peut être réalisé pendant une épilation ou un soin du corps",
            ],
          },
          {
            id: 400,
            title: "Abonnement annuel soin visage `01:15`",
            image: "soinvisageannuel",
            price: 960,
            description: [
              "Profitez d’un abonnement de soin visage à l’année. 1 heure de soin visage par mois à 80€ au lieu de 89€, personnalisé en fonction de l’état de votre peau au moment du soin.",
            ],
          },
        ],
      },
      {
        id: 150,
        title: "Rituels Corps",
        image: "RICO_0",
        description: [
          "Découvrez les différentes destinations de nos voyages bien-être. Un moment d'évasion unique.",
        ],
        benefits: [
          {
            id: 100,
            title: "Rite du Hammam `01:30`",
            image: "RICO_rite_hammam",
            price: 115,
            more: true,
            description: [
              "Relaxation dans le hammam. L'exfoliation traditionnelle au savon noir avec gant de kessa se fait ensuite pour débarrasser les cellules mortes. Puis le modelage Oriental est pratiqué avec le nectar de beauté enrichi notamment à l'huile d'argan, pour relaxer le corps purifié.",
            ],
          },
          {
            id: 150,
            title: "Rituel Sabi Sabi en Terre d'Afrique `01:45`",
            image: "RICO_sabi_sabi",
            price: 120,
            more: true,
            description: [
              "Les 3 produits de ce rituel sont certifiés Bio COSMOS ORGANIC. Les graines de baobab du gommage éliminent impuretés et cellules mortes, permettant ainsi à la peau d’absorber les bienfaits des huiles essentielles relaxantes lors de la phase d'enveloppement. Puis, le bien-être physique et psychique est optimisé lors du modelage Africain Sabi Sabi pratiqué avec le nectar aux plantes d'Afrique.",
            ],
          },
          {
            id: 200,
            title: "Croisière bien‑être en Polynésie `01:45`",
            image: "RICO_polynesie",
            price: 120,
            more: true,
            description: [
              "Ce rituel aux senteur divines de monoï, mangue et frangipanier démarre par une exfoliation en douceur au sable fin de bora bora, puis se prolonge par une sieste de bien-être tropicale au beurre de mangue, extrêmement relaxante pour les tensions physiques et pour l'esprit, mais aussi nourrissante pour la peau. Enfin le modelage Polynésien Sweet Lomi, très ressourçant, est pratiqué avec le nectar de beauté à la fleur de frangipanier.",
            ],
          },
          {
            id: 250,
            title: "Rite Holistic en Amazonie `01:45`",
            image: "RICO_amazonie",
            price: 120,
            more: true,
            description: [
              "Le sucre roux du gommage, mélangé à l'huile de noix du Brésil, fond sur la peau pour élimine les cellules mortes et préparer l'épiderme à recevoir l'enveloppement anti-stress à l'acérola. Puis le modelage holistic au bambou, intégrant des manœuvres drainantes, est pratiqué avec le nectar aux effluves raffinées fruitée de mangue et fruit de la passion un corps relâché et très léger !",
            ],
          },
          {
            id: 260,
            title: "Célébration Japonaise `00:60`",
            image: "celebration_japonaise",
            price: 75,
            more: true,
            description: [
              "Ce Rituel zen spécifique du dos, démarre avec un gommage salé aux graines de sésame et lemongrass, puis se prolonge par la douceur nourrissante d’un enveloppement chaud très cocooning, au beurre de karité parfumé au jasmin. Le soin se termine par le massage impérial japonais du dos afin d’équilibrer le corps et l’esprit.",
            ],
          },
          {
            id: 270,
            title: "Sauna Japonais `00:30`",
            image: "sauna_japonais",
            price: 35,
            more: true,
            description: [
              "Le sauna infrarouges est depuis toujours connu par les japonais pour ses vertus apaisantes et détoxifiantes. Comme le soleil, les deux dômes du sauna et le matelas chauffant génèrent des infrarouges longs dénués de rayons UV. Recommandé pour :",
              "`DETOX` Elimination des toxines et métaux lourds 4x plus que le sauna traditionnel",
              "`AMINCISSANT` Perte de 600 calories par séances, meilleure qualité de peau, perte de centimètres",
              "`RELAXANT` Amélioration du sommeil, récupération musculaire.",
            ],
          },
          {
            id: 280,
            title: "Abonnement Sauna Japonais `00:30`",
            image: "abonnementsauna",
            price: 350,
            description: [
              "12 séances de 30 minutes dont 2 offertes.",
            ],
          },
          {
            id: 300,
            title: "Hammam `00:30`",
            image: "RICO_hammam",
            price: 35,
            description: [
              "Profiter des bienfaits de la vapeur associé à l'aromathérapie.",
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
            title: "Passeport `01:10`",
            image: "passeport",
            price: 320,
            description: [
              "Avec votre passeport profitez de 5 massage de 1 heure au chox pendant 1 an.",
            ],
          },
          {
            id: 100,
            title: "Tour du Monde en 90 min `01:30`",
            image: "MODG_tour_du_monde",
            price: 115,
            description: [
              "Modelage signature corps et visage, alliant plusieurs techniques de modelage du monde.",
            ],
          },
          {
            id: 150,
            title: "Modelage Polynésien `01:00`",
            image: "MODG_polynesien",
            price: 80,
            more: true,
            description: [
              "Modelage relaxant, enveloppant suivant le rythme des vagues, procure une douce sensation de détente profonde, et de lâcher prise absolu..",
            ],
          },
          {
            id: 200,
            title: "Modelage Oriental `01:00`",
            image: "MODG_oriental",
            price: 80,
            description: [
              "Modelage dont les mouvements sont inspirés de la danse orientale.",
            ],
          },
          {
            id: 250,
            title: "Modelage Africain `01:00`",
            image: "MODG_sabi_sabi",
            price: 80,
            more: true,
            description: [
              "Ce modelage draine en profondeur et relance la circulation sanguine et lymphatique. Il raffermit la peau, chasse les tensions musculaires, stimule l’énergie du corps, les sens et l'esprit...",
            ],
          },
          {
            id: 300,
            title: "Modelage Holistic au Bambou `01:00`",
            image: "MODG_bambou",
            price: 80,
            more: true,
            description: [
              "Modelage décontractant, défatiguant apporte légèreté, notamment au niveau des jambes avec les manœuvres drainantes effectuées avec le bambou.",
            ],
          },
          {
            id: 350,
            title: "Escale Bien‑être `00:30`",
            image: "MODG_escale",
            price: 45,
            description: [
              "Modelage signature relaxant du dos.",
            ],
          },
          {
            id: 400,
            title: "Massage Traditionnel Indien du Visage `00:30`",
            image: "MODG_indien",
            price: 39,
            more: true,
            description: [
              "Massage ancestral venant du Kerala. Des techniques anti-âge au massage crânien, il permet d'évacuer la fatigue et de lâcher prise.",
            ],
          },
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
            title: "Bilan Minceur `01:00`",
            image: "SNMC_bilan",
            price: 45,
            more: true,
            description: [
              "Avant de débuter une cure Minceur Expert, j'effectue un bilan corporel personnalisé de 1 heure afin de comprendre votre problématique et d’établir le programme minceur le plus adapté.",
              "**CURE MINCEUR PERSONNALISÉE** : *Prix et nombre de séances à prévoir en fonction du bilan minceur.*",
              "Chez *Destination Spa* chaque cure minceur est unique car chaque personne est unique, nous établissons une cure sur-mesure en fonction de vos attentes et de votre bilan.",
            ],
          },
          {
            id: 150,
            title: "Madérothérapie Séance unique Ventre ou Jambes `01:00`",
            image: "SNMC_madero",
            price: 120,
            more: true,
            description: [
              "Massage ancestral colombien, utilisant divers outils en bois pour réharmoniser la silouhette.",
            ],
          },
          {
            id: 200,
            title: "Bioslimming Active Wrap `01:00`",
            image: "bioslimming",
            price: 95,
            more: true,
            description: [
              "Enveloppement amincissant innovant qui se concentre sur la réduction de la cellulite et de la graisse. Ce soin intègre une combinaison d’ingrédients actifs puissants pour offrir des résultats exceptionnels visibles dès la première séance. Sa formule unique est un mélange d’extraits de plantes, caféine, huiles essentielles, extrait d’algues et agents thermiques (chaud et froid). C’est une expérience revitalisante qui délivre une double sensation : une chaleur vivifiante et des energies rafraîchissantes. Ce orocessus thermique stimule la micro-circulation et cible spécifiquement les cellules graisseuses, améliore l’apparence de la cellulite et favorise la perte de poids tout en gardant la peau ferme et tonifiée. De plus, ce traitement contribue à soulager les jambes lourdes grâce à ces propriétés anti-inflammatoires.",
            ],
          },
        ],
      },
      {
        id: 250,
        title: "Soins Enfants\net Adolescents",
        image: "SEEA_0",
        description: [
          "Tout les soins adaptés pour les peaux jeunes et sensible des enfants, à partir de 6 ans.",
        ],
        benefits: [
          {
            id: 100,
            title: "Ma Mini‑escale Bien‑être `00:20`",
            image: "SEEA_escale",
            price: 28,
            description: [
              "Modelage en douceur du dos, pour les enfants à partir de 6 ans.",
            ],
          },
          {
            id: 150,
            title: "Soin du Dos Anti‑stress `01:00`",
            image: "SEEA_dos",
            price: 60,
            more: true,
            description: [
              "Soin du dos recommandé à partir de 12 ans, ce soin permet de détoxifier la peau en douceur avec un gommage et un enveloppement doux adapté à votre peau. Le soin se termine par un modelage du dos relaxant idéal lors de périodes stressantes comme les examens ou le passage en classe supérieure. Ce soin est également adapté pour les pré-adultes, qui passent leurs derniers diplôme avant de rentrer dans la vie active.",
            ],
          },
          {
            id: 200,
            title: "Soin du Visage Détox `00:50`",
            image: "SEEA_detox",
            price: 55,
            more: true,
            description: [
              "Soin détoxifiant pour retrouver un grain de peau plus lisse et des imperfections atténués. Nettoyage de peau en douceur dès 12 ans.",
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
            title: "Soin du Regard Flash `00:15`",
            image: "SVGE_flash",
            price: 15,
            more: true,
            description: [
              "Un soin flash qui illumine, apaise et rafraichit le contour de l’œil en 15 minutes. Ce soin peut être réalisé pendant une épilation ou un soin du corps",
            ],
          },
          {
            id: 150,
            title: "Réhaussement Cils `01:00`",
            image: "BTRG_rehaussement",
            price: 60,
            more: true,
            description: [
              "Pour ouvrir le regard, l’étape du mascara est souvent indispensable. Mais pour un résultat durable, il existe une technique innovante : le rehaussement de cils. Ce dernier permet de donner une belle courbure aux cils pendant plusieurs semaines. Cette méthode ouvre le regard dès la racine des cils. Associez-le à une teinture et un soin Lash Botox afin d'obtenir un résultat spectaculaire.",
              "`+15 min` · `10€` en supplément pour\nun réhaussement de cils **avec teinture**",
            ],
          },
          {
            id: 200,
            title: "Brow Lift `01:00`",
            image: "BTRG_brown",
            price: 60,
            more: true,
            description: [
              "Technique innovante permettant de rehausser les poils et discipliner les sourcils les plus rebelles. Idéal quand vos sourcils sont tombants ou frisés. Vous pouvez associer ce soin à une teinture de sourcils pour un meilleur résultat.",
            ],
          },
          {
            id: 250,
            title: "Teinture Cils\nou Sourcils `00:30`",
            image: "BTRG_teinture",
            price: 25,
            description: [
              "Couleur adaptée en fonction de l’harmonie de votre visage. Masque contour des yeux inclus.",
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
            title: "Maquillage Flash `00:30`",
            image: "MAQU_flash",
            price: 15,
            description: [
              "Profitez d’une remise en beauté après votre soin.",
            ],
          },
          {
            id: 150,
            title: "Maquillage Jour `00:30`",
            image: "MAQU_jour",
            price: 25,
            description: [
              "Prestation comprenant maquillage léger et naturel du teint, des yeux et de la bouche.",
            ],
          },
          {
            id: 200,
            title: "Maquillage Soirée `00:45`",
            image: "MAQU_soiree",
            price: 40,
            description: [
              "Maquillage personnalisé en fonction de vos habitudes, tenue et de votre soirée.",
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
            id: 100,
            title: "Soin des Ongles `00:30`",
            image: "SOMP_ongles",
            price: 30,
            description: [
              "Mise en forme de vos ongles, travail des cuticules, application d’huile nourrissante pour les ongles.",
            ],
          },
          {
            id: 150,
            title: "Soin des Mains `00:45`",
            image: "SOMP_mains",
            price: 45,
            description: [
              "Véritable soin des mains avec mise en forme de vos ongles, gommage, masque et massage des mains.",
            ],
          },
          {
            id: 200,
            title: "Soin des Pieds\nAnti-callosités `01:00`",
            image: "SOMP_anti",
            price: 49,
            description: [
              "Soin complet avec masque anti-callosités et modelage relaxant. Retrouvez des pieds doux et libérés.",
            ],
          },
          {
            id: 250,
            title: "Vernis semi-permanent\nMains ou Pieds `00:45`",
            image: "SOMP_vernis",
            price: 35,
            more: true,
            description: [
              "Pose de vernis semi-permanent vegan et français de la marque française 1944 Paris, tenue et brillance garantie 3 semaines. Un large choix de couleurs vous attend à l’institut pour toutes les occasions et envies.",
            ],
          },
        ],
      },
      {
        id: 300,
        title: "Les Épilations",
        image: "EPIL_0",
        description: [
          "Toutes nos épilations sont adaptées aux peaux sensibles. Nos cires contiennent de la résine de pin et du beurre de karité.",
        ],
        benefits: [
          {
            id: 100,
            title: "Sourcils Entretien",
            price: 10,
          },
          {
            id: 150,
            title: "Sourcils Création de Ligne",
            price: 15,
            description: [
              "Après avoir pris les mesures de vos sourcils, nous épilons à la cire et à la pince les sourcils pour leurs redonner une ligne. Cette prestation permet d'embellir le regard et de corriger l'asymétrie de vos sourcils.",
            ],
          },
          {
            id: 200,
            title: "Lèvres Supérieur",
            price: 10,
          },
          {
            id: 250,
            title: "Visage",
            price: 25,
          },
          {
            id: 300,
            title: "Aisselles",
            price: 13,
          },
          {
            id: 350,
            title: "Demi-jambes",
            price: 22,
          },
          {
            id: 400,
            title: "Jambes Entières",
            price: 30,
          },
          {
            id: 450,
            title: "Maillot Classique",
            price: 16,
          },
          {
            id: 500,
            title: "Maillot Échancré ou Brésilien",
            price: 20,
          },
          {
            id: 550,
            title: "Maillot Semi-intégral ou Intégral",
            price: 32,
          },
          {
            id: 600,
            title: "Bras",
            price: 20,
          },
          {
            id: 650,
            title: "Dos ou Torse",
            price: 30,
          },
          {
            id: 700,
            title: "Sourcils & Lèvres `FORFAIT`",
            price: 18,
          },
          {
            id: 750,
            title: "Demi-jambes & Maillot & Aisselles `FORFAIT`",
            price: 38,
            description: [
              "`10€` en supplément pour\nun maillot échancré ou brésilien",
              "`20€` en supplément pour\nun maillot semi-intégral ou intégral",
            ],
          },
          {
            id: 800,
            title: "Jambes Entières & Maillot & Aisselles `FORFAIT`",
            price: 47,
            description: [
              "`10€` en supplément pour\nun maillot échancré ou brésilien",
              "`20€` en supplément pour\nun maillot semi-intégral ou intégral",
            ],
          },
        ],
      },
    ],
  },
};
