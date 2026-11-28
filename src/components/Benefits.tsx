import type { Benefit, Category, Content } from "../types";
import { Figure, Markdown, Paragraphs, SectionTitle, TwoPerRow } from "./common";

/** Section « Les soins » (#benefits) : la liste des catégories. */
export function BenefitsSection({ benefits, bookingUrl }: { benefits: Content["benefits"]; bookingUrl: string }) {
  return (
    <section id="benefits">
      <a href="#benefits">
        <SectionTitle level={3} title={benefits.title} backTo="" />
      </a>
      <TwoPerRow>
        {benefits.categories.map((category) => (
          <CategorySection key={category.id} category={category} bookingUrl={bookingUrl} />
        ))}
      </TwoPerRow>
    </section>
  );
}

/** Une catégorie (#category-100) : sa carte, puis ses prestations quand elle est ouverte. */
function CategorySection({ category, bookingUrl }: { category: Category; bookingUrl: string }) {
  const id = `category-${category.id}`;
  return (
    <section id={id}>
      <a href={`#${id}`} className="row">
        {category.image && <Figure image={category.image} />}
        <div>
          <SectionTitle level={4} title={category.title} backTo="benefits" />
          <Paragraphs texts={category.description} />
        </div>
      </a>
      <TwoPerRow>
        {category.benefits.map((benefit) => (
          <BenefitCard
            key={benefit.id}
            benefit={benefit}
            bookingUrl={bookingUrl}
            detailsId={`benefit-${category.id}-${benefit.id}`}
          />
        ))}
      </TwoPerRow>
    </section>
  );
}

/**
 * Carte d'une prestation : image, titre, description, prix et bouton « réserver ».
 * `detailsId` : id de la page détaillée, vers laquelle pointe le lien « + voir plus ».
 */
function BenefitCard({ benefit, bookingUrl, detailsId }: { benefit: Benefit; bookingUrl: string; detailsId?: string }) {
  return (
    <div className="row">
      {benefit.image && <Figure image={benefit.image} />}
      <div>
        <Markdown as="h5" text={benefit.title} />
        <div className="description">
          {benefit.more && detailsId && (
            <a className="more" href={`#${detailsId}`}>
              + voir plus
            </a>
          )}
          <div className="content">
            <Paragraphs texts={benefit.description} />
          </div>
        </div>
        <div className="price_book">
          <div>
            <Price euros={benefit.price} />
            <a href={benefit.bookingUrl ?? bookingUrl} className="book">
              <span>réserver</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 89.9 → 89 €90 */
function Price({ euros }: { euros: number }) {
  const cents = Math.round(euros * 100);
  return (
    <span className="price">
      <span>{Math.floor(cents / 100)}</span>
      <span>€</span>
      <span>{String(cents % 100).padStart(2, "0")}</span>
    </span>
  );
}

/**
 * Pages « + voir plus » : une section plein écran par prestation (#benefit-100-50),
 * avec la description complète. La flèche retour ramène à la catégorie.
 */
export function BenefitDetails({ categories, bookingUrl }: { categories: Category[]; bookingUrl: string }) {
  return (
    <div className="all-benefits">
      {categories.flatMap((category) =>
        category.benefits.map((benefit) => (
          <section key={`${category.id}-${benefit.id}`} id={`benefit-${category.id}-${benefit.id}`}>
            <a>
              <SectionTitle level={4} backTo={`category-${category.id}`} />
            </a>
            <BenefitCard benefit={benefit} bookingUrl={bookingUrl} />
          </section>
        )),
      )}
    </div>
  );
}
