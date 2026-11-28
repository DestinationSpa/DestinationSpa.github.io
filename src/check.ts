import type { Content } from "./types";

/**
 * Erreurs que TypeScript ne peut pas détecter : identifiants en double, images manquantes.
 * Appelée par la page : en dev l'erreur s'affiche dans le navigateur, et le build s'arrête.
 */
export function checkContent({ introduction, benefits }: Content, images: string[]) {
  const errors: string[] = [];
  const checkImage = (image: string | undefined, where: string) => {
    if (image && !images.includes(image)) errors.push(`${where} : image "${image}" absente du dossier images/`);
  };
  const checkUnique = (ids: number[], where: string) => {
    const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
    if (duplicates.length) errors.push(`${where} : id en double ${duplicates.join(", ")}`);
  };

  introduction.images.forEach((image) => checkImage(image, "introduction"));
  checkUnique(benefits.categories.map((category) => category.id), "catégories");
  for (const category of benefits.categories) {
    checkImage(category.image, `catégorie ${category.id}`);
    checkUnique(category.benefits.map((benefit) => benefit.id), `prestations de la catégorie ${category.id}`);
    for (const benefit of category.benefits) {
      checkImage(benefit.image, `prestation ${category.id}-${benefit.id}`);
    }
  }

  if (errors.length) throw new Error(`Contenu invalide :\n  ${errors.join("\n  ")}`);
}
