import {
  parsePage,
  type Product,
  type ProductPage,
} from "../domain/product.ts";

export const PAGE_SIZE = 12;
const examples = [
  "Mochila de viaje",
  "Lámpara de escritorio",
  "Botella térmica",
  "Cuaderno de ideas",
  "Audífonos de estudio",
  "Reloj minimalista",
  "Bolso de fin de semana",
  "Silla de lectura",
  "Taza de cerámica",
  "Teclado compacto",
  "Organizador de cables",
  "Soporte para portátil",
  "Funda de teléfono",
  "Mesa auxiliar",
  "Cámara de bolsillo",
  "Estuche de viaje",
];
export const demoProducts: Product[] = examples.map((title, i) => ({
  id: -(i + 1),
  title,
  description:
    "Producto ilustrativo para explorar el catálogo sin conexión. Selección de objetos para el día a día.",
  price: 19 + i * 7,
  category: i % 2 ? "Hogar" : "Accesorios",
  thumbnail: "",
  rating: 4.2 + (i % 4) / 10,
}));

export async function fetchProducts(
  query: string,
  skip: number,
  signal: AbortSignal,
  fetcher: typeof fetch = fetch,
): Promise<ProductPage> {
  const params = new URLSearchParams({
    q: query,
    skip: String(skip),
    limit: String(PAGE_SIZE),
  });
  const response = await fetcher(
    `https://dummyjson.com/products/search?${params}`,
    { signal },
  );
  if (!response.ok)
    throw new Error(`El catálogo no respondió (HTTP ${response.status}).`);
  return parsePage(await response.json());
}

export function getDemoPage(query: string, skip: number): ProductPage {
  const filtered = demoProducts.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()),
  );
  return {
    products: filtered.slice(skip, skip + PAGE_SIZE),
    total: filtered.length,
  };
}
