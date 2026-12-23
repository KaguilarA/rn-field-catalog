import type { Product } from './product.ts';

/**
 * Product row data and the detail-opening action.
 */
export interface ProductCardProps {
  /**
   * Catalog product rendered by this row.
   */
  product: Product;
  /**
   * Open the selected product in its feature-owned detail.
   */
  open: (product: Product) => void;
}
