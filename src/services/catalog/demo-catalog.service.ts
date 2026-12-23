import type { Product } from '../../contracts/catalog/product.ts';
import type { ProductPage } from '../../contracts/catalog/product-page.ts';
import { PAGE_SIZE } from '../../config/catalog-options.ts';

const examples = [
  'Mochila de viaje',
  'Lámpara de escritorio',
  'Botella térmica',
  'Cuaderno de ideas',
  'Audífonos de estudio',
  'Reloj minimalista',
  'Bolso de fin de semana',
  'Silla de lectura',
  'Taza de cerámica',
  'Teclado compacto',
  'Organizador de cables',
  'Soporte para portátil',
  'Funda de teléfono',
  'Mesa auxiliar',
  'Cámara de bolsillo',
  'Estuche de viaje',
];

/**
 * Explicit offline sample products with negative identities separate from the API catalog.
 */
export const demoProducts: Product[] = examples.map((title, i) => ({
  id: -(i + 1),
  title,
  description:
    'Producto ilustrativo para explorar el catálogo sin conexión. Selección de objetos para el día a día.',
  price: 19 + i * 7,
  category: i % 2 ? 'Hogar' : 'Accesorios',
  thumbnail: '',
  rating: 4.2 + (i % 4) / 10,
}));

/**
 * Search and paginate the explicitly selected local demo product collection.
 */
export function getDemoPage(query: string, skip: number): ProductPage {
  const filtered = demoProducts.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));
  return {
    products: filtered.slice(skip, skip + PAGE_SIZE),
    total: filtered.length,
  };
}
