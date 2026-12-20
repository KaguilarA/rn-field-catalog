export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  rating: number;
};
export type ProductPage = { products: Product[]; total: number };

export function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false;
  const p = value as Record<string, unknown>;
  return (
    Number.isInteger(p.id) &&
    typeof p.title === "string" &&
    typeof p.description === "string" &&
    typeof p.price === "number" &&
    Number.isFinite(p.price) &&
    p.price >= 0 &&
    typeof p.category === "string" &&
    typeof p.thumbnail === "string" &&
    typeof p.rating === "number" &&
    Number.isFinite(p.rating)
  );
}

export function isFavorites(value: unknown): value is Product[] {
  return Array.isArray(value) && value.every(isProduct);
}

export function parsePage(value: unknown): ProductPage {
  if (typeof value !== "object" || value === null)
    throw new Error("Respuesta inválida del catálogo.");
  const page = value as Record<string, unknown>;
  if (
    !Array.isArray(page.products) ||
    !page.products.every(isProduct) ||
    typeof page.total !== "number" ||
    !Number.isInteger(page.total) ||
    page.total < 0
  ) {
    throw new Error("Respuesta inválida del catálogo.");
  }
  return { products: page.products, total: page.total };
}

/** Deduplicate API pages while preserving the first-seen order. */
export function mergeProducts(current: Product[], next: Product[]) {
  const merged = new Map(current.map((p) => [p.id, p]));
  next.forEach((p) => merged.set(p.id, p));
  return [...merged.values()];
}
