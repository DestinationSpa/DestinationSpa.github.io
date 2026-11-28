import type { Content } from "../types";
import { BenefitDetails, BenefitsSection } from "./Benefits";
import { Markdown } from "./common";
import { InfosSection } from "./Infos";
import { IntroductionSection } from "./Introduction";

// Contenu de la page (tout ce qui est dans <body>).
//
// Le site est une seule page, sans framework côté navigateur : la navigation
// repose sur les ancres (#benefits, #category-100, #benefit-100-50…) et le
// sélecteur CSS `:target`, qui affiche en plein écran la section dont l'id est
// dans l'URL.
//
//   #               accueil : en-tête + titres des 3 sections
//   #benefits       les catégories de soins
//   #category-100   les prestations d'une catégorie
//   #benefit-100-50 le détail d'une prestation (« + voir plus »)
//   #infos          horaires et contacts
//   #introduction   présentation de l'institut

export function Site({ content }: { content: Content }) {
  const { home, benefits, infos, introduction, bookingUrl } = content;
  return (
    <>
      <div>
        <header>
          <div>
            <Markdown as="h1" text={home.title} />
            <Markdown as="h2" text={home.subtitle} />
            {home.note && <Markdown as="p" className="note" text={home.note} />}
          </div>
        </header>
        <main>
          <div>
            <BenefitsSection benefits={benefits} bookingUrl={bookingUrl} />
            <InfosSection infos={infos} />
            <IntroductionSection introduction={introduction} />
          </div>
        </main>
      </div>
      <BenefitDetails categories={benefits.categories} bookingUrl={bookingUrl} />
    </>
  );
}
