import { parsePage } from '../../services/catalog/product.service.ts';
import type { ProductPage } from '../../contracts/catalog/product-page.ts';
import { PAGE_SIZE } from '../../config/catalog-options.ts';

/**
 * Fetch one remote product page with encoded search and a caller-owned cancellation signal.
 */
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
  const response = await fetcher(`https://dummyjson.com/products/search?${params}`, { signal });
  if (!response.ok) throw new Error(`El catálogo no respondió (HTTP ${response.status}).`);
  return parsePage(await response.json());
}
