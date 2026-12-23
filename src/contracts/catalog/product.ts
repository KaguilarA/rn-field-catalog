/**
 * Validated product shared by catalog networking and presentation.
 */
export type Product = {
  /**
   * Stable identity of this local record.
   */
  id: number;
  /**
   * User-visible title or user-entered description.
   */
  title: string;
  /**
   * Supporting product description returned by the catalog.
   */
  description: string;
  /**
   * Display price expressed in USD.
   */
  price: number;
  /**
   * Persisted category used for filtering and presentation.
   */
  category: string;
  /**
   * Remote image URL, or an empty value for the local illustration.
   */
  thumbnail: string;
  /**
   * Product rating supplied by the catalog.
   */
  rating: number;
};
