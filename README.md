# Destination Spa

Site vitrine de [spadestination.fr](https://spadestination.fr) : une seule page,
écrite en composants React et transformée en HTML statique par
[Astro](https://docs.astro.build) au moment du build. Aucun React n'est envoyé
au navigateur, et il n'y a pas de serveur à faire tourner.

## Accès : le site n'est pas encore officiel

| Adresse                     | Ce qu'on y voit                                                              |
| --------------------------- | ---------------------------------------------------------------------------- |
| `spadestination.fr/`        | Redirection vers Kalendes, comme la version actuellement en ligne.           |
| `spadestination.fr/home/`   | Le nouveau site (en dev : http://localhost:4321/home/).                       |
| `spadestination.fr/reserver/…` | Les pages de réservation (voir plus bas).                                |

Les visiteurs ne voient donc rien de changé. Les pages cachées portent une
balise `noindex` pour ne pas apparaître dans Google, mais elles ne sont pas
protégées : toute personne qui connaît l'adresse peut les ouvrir.

Pour rendre le site officiel : supprimer `src/pages/index.astro`, renommer
`src/pages/home.astro` en `index.astro`, retirer les balises
`<meta name="robots" content="noindex">` et remplacer les liens `/home/` de
`src/pages/reserver/` par `/`.

## Maquettes de refonte : /v1 à /v5

Cinq propositions de direction artistique, construites à partir du même
`src/content.ts`. Sommaire : http://localhost:4321/maquettes/ (un bouton en bas
à gauche de chaque page permet aussi de passer de l'une à l'autre).

| Adresse  | Direction                                                                                     |
| -------- | --------------------------------------------------------------------------------------------- |
| `/v1/`   | Éditorial : ivoire & terracotta, plusieurs pages (soins, une page par univers, institut, infos). |
| `/v2/`   | Botanique : vert olive & bois, une seule page avec carte des soins interactive.                 |
| `/v3/`   | Carnet de voyage : tableau des départs, cartes d'embarquement, une page par soin.              |
| `/v4/`   | Destination : d'après le cahier des charges de Marine. Couleurs de l'institut (#CA9178, #E3BBAA), Playfair Display & Aleo, accueil en itinéraire, une page par destination, tarifs, contact. |
| `/v5/`   | Départs : d'après les retours de Marine sur la V4. Charte de la V4, tableau des départs et cartes d'embarquement de la V3, une page par besoin comme Kalendes (Réserver, Offrir, Boutique, L'institut, quiz « Quel soin pour moi ? »), textes et boutons plus grands. |

```
src/lib/site.ts          ← données dérivées du contenu : durées, prix, liens d'itinéraire,
                           horaires, FAQ (nouveau texte, à relire), données Google (schema.org)
src/lib/open-status.ts   ← « Ouvert / Fermé » en direct (heure de Paris)
src/mockups/shared/      ← composants communs : <head>, icônes, carte, sélecteur de maquette
src/mockups/v1…v5/       ← mise en page et styles de chaque maquette
                           (v4/data.ts, v5/data.ts : destinations, valeurs, avis ;
                           v5/data.ts : questions du quiz et soins qu'il peut proposer)
src/pages/v1…v5/         ← les pages
src/pages/destination-spa.vcf.ts ← fiche contact à enregistrer dans le téléphone
```

Une fois une version choisie : supprimer les autres (`src/pages/vX/`,
`src/mockups/vX/`), `src/pages/maquettes.astro` et `VersionSwitcher.astro`.

## Installation

Node.js 22.23 ou plus récent, puis :

```sh
npm install
```

## Commandes

| Commande          | Effet                                                                                                                                  |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`     | Serveur de développement (Vite) sur http://localhost:4321 : la page se met à jour à chaque enregistrement. Les erreurs de types s'affichent dans le terminal. Aussi accessible depuis un téléphone sur le même réseau (adresse « Network » affichée au démarrage). |
| `npm run build`   | Vérifie les types puis génère le site dans `dist/`. S'arrête au moindre problème.                                                        |
| `npm run preview` | Sert le contenu de `dist/` tel qu'il sera mis en ligne.                                                                                 |
| `npm run check`   | Vérifie seulement les types TypeScript (fautes de frappe dans les noms de champs, champ manquant…).                                     |

## Organisation

```
src/
  content.ts          ← tout le contenu : textes, prix, horaires, contacts…
  types.ts            ← la description de chaque champ du contenu
  pages/index.astro   ← la page : <head>, styles, et <Site /> dans le <body>
  components/         ← les composants React
    Site.tsx            en-tête + les 3 sections
    Benefits.tsx        les soins : catégories, cartes, pages « voir plus »
    Infos.tsx           horaires et contacts
    Introduction.tsx    l'institut
    common.tsx          titres, images, markdown…
  styles/
    style.css           la feuille de style
    narrow-screens.css  la réduction de la page sur les petits écrans
  kalendes.ts         ← réglages de la réservation en ligne Kalendes
  pages/reserver/     ← pages de réservation (voir plus bas)
  check.ts            ← vérifications du contenu (id en double, images manquantes)
  images.ts           ← optimisation des images
  markdown.ts         ← conversion du markdown des textes
images/               ← images originales, en haute résolution
public/               ← copié tel quel dans le site : police, icônes, CNAME
dist/                 ← le site généré, à déployer (non versionné)
```

## Modifier le contenu

Tout se passe dans `src/content.ts`. VS Code signale directement les erreurs
(champ manquant, mal orthographié…) et `types.ts` documente chaque champ.

Les textes acceptent un markdown simple :

| Écrire                    | Pour obtenir              |
| ------------------------- | ------------------------- |
| `*texte*`                 | _italique_                |
| `**texte**`               | **gras**                  |
| `` `01:00` ``             | un badge (durée, prix…)   |
| `[texte](https://…)`      | un lien                   |
| `\n`                      | un retour à la ligne      |

Une description est une liste de paragraphes :

```ts
description: [
  "Premier paragraphe.",
  "`DETOX` Second paragraphe, avec un badge.",
],
```

### Identifiants

Chaque catégorie et chaque prestation a un `id` qui apparaît dans les liens
(`spadestination.fr/home/#category-100`, `#benefit-100-50`). Pour que les liens déjà
partagés continuent de fonctionner, **ne jamais modifier un id existant**. Pour
un nouvel élément, choisir un numéro jamais utilisé. Les id de prestations sont
propres à leur catégorie.

### Images

Déposer l'image originale (jpg, png…) dans `images/`, puis la référencer par
son nom sans l'extension : `image: "SVGE_0"` pour `images/SVGE_0.png`. Astro la
réduit (555 px de haut maximum) et la convertit en webp.

Si une image référencée n'existe pas ou si un id est en double, la page affiche
l'erreur en dev et le build s'arrête.

## Fonctionnement de la page

Il n'y a qu'une page : la navigation repose sur les ancres de l'URL
(`#benefits`, `#category-100`…) et le sélecteur CSS `:target`, qui affiche en
plein écran la section ciblée. Le seul JavaScript est un petit script dans
`index.astro` qui fait fonctionner la flèche « retour » des titres.

## Réservation en ligne (Kalendes)

Les boutons « réserver » et le lien des cartes cadeaux mènent au module de
réservation Kalendes de l'institut (`destinationspa.kalendes.com`), affiché
dans le site (« marque blanche »). Tout se règle dans `src/kalendes.ts` :
**rien n'est à modifier dans le compte Kalendes**.

| Page                       | Rôle                                                                                     |
| -------------------------- | ---------------------------------------------------------------------------------------- |
| `/reserver/reglages/`      | Page de test : choisir l'intégration, le module de départ, l'affichage, les boutons, les couleurs… puis voir le rendu. Affiche aussi le code à copier pour en faire le réglage par défaut. |
| `/reserver/`               | La réservation, avec les réglages par défaut (`DEFAULT_SETTINGS`) ou ceux de l'URL, ex : `/reserver/?pageAtStart=gift&displayMode=SIMPLE`. |
| `/reserver/ancien-widget/` | L'ancien widget Kalendes (fenêtre flottante), pour comparaison.                          |

Pendant la phase de test, les boutons du site passent par `/reserver/reglages/`.
Une fois les réglages choisis : les reporter dans `DEFAULT_SETTINGS`, puis
remplacer `/reserver/reglages/` par `/reserver/` en haut de `src/content.ts`.

Pour ouvrir directement une famille ou une prestation Kalendes :
`/reserver/?famille=<id>` ou `/reserver/?article=<id>` (identifiants dans
Kalendes : Paramètres avancés > Promotions > Liens externes).

Dans `src/content.ts`, chaque prestation réservable en ligne a son lien direct :
`bookingUrl: book(2743049)`, où le numéro est l'identifiant de la prestation
dans Kalendes. Les prestations, prix et durées ont été alignés sur Kalendes le
29 novembre 2026 ; celles qui n'y figurent plus sont marquées « À CONFIRMER ».

Documentation Kalendes : [marque blanche](https://help.kalendes.com/fr/article/marque-blanche-13h9u79/),
[ancien widget](https://www.kalendes.com/widget/exemples).

## Mise en ligne

`dist/` contient tout le site (HTML, CSS, images, police, `CNAME`). Il suffit
de publier ce dossier sur n'importe quel hébergement statique, par exemple
GitHub Pages.
