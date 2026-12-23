import type { Product } from './product.ts';

/**
 * Validated product page returned by an API or the explicit local source.
 */
export type ProductPage = {
  /**
   * Products belonging to this validated page.
   */
  products: Product[]; /**
   * Total matching records reported by the current source.
   */
  total: number;
};
