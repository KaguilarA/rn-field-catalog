import type { useCatalogScreen } from '../../hooks/catalog/use-catalog-screen.ts';

/**
 * Presentation-only access to the owning catalog hook contract.
 */
export interface CatalogPartProps {
  /**
   * State and actions; this type-only dependency adds no runtime screen import.
   */
  vm: ReturnType<typeof useCatalogScreen>;
}
