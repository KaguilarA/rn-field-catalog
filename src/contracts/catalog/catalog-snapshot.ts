import type { Product } from './product.ts';
import type { Phase } from './catalog-phase.ts';

/**
 * Catalog query snapshot guarded against obsolete request results.
 */
export type Snapshot = {
  /**
   * Identity of the storage namespace, query or local calendar day.
   */
  key: string;
  /**
   * Records currently exposed by this request snapshot.
   */
  items: Product[];
  /**
   * Total matching records reported by the current source.
   */
  total: number;
  /**
   * Current request loading phase.
   */
  phase: Phase;
  /**
   * User-facing error message for this operation.
   */
  error: string;
  /**
   * Whether another catalog page remains available.
   */
  hasMore: boolean;
};
