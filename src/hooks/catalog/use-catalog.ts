import type { Snapshot } from '../../contracts/catalog/catalog-snapshot.ts';
import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchProducts } from '../../api/catalog/products.api.ts';
import { getDemoPage } from '../../services/catalog/demo-catalog.service.ts';
import { mergeProducts } from '../../services/catalog/product.service.ts';

/**
 * Coordinate paginated catalog requests, cancellation and stale-response protection.
 */
export function useCatalog(query: string, demo: boolean) {
  const key = JSON.stringify([query, demo]);
  const [snapshot, setSnapshot] = useState<Snapshot>({
    key: '',
    items: [],
    total: 0,
    phase: 'loading',
    error: '',
    hasMore: false,
  });
  const request = useRef<AbortController | null>(null);
  const offset = useRef(0);
  const endReached = useRef(false);
  const busy = useRef(false);
  const version = useRef(0);

  const load = useCallback(
    async (kind: 'loading' | 'refreshing' | 'more') => {
      if (kind === 'more' && (busy.current || endReached.current)) return;
      request.current?.abort();
      const controller = new AbortController();
      const id = ++version.current;
      request.current = controller;
      busy.current = true;
      const skip = kind === 'more' ? offset.current : 0;
      let timedOut = false;
      const timeout = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, 12000);
      try {
        const page = await (demo
          ? Promise.resolve(getDemoPage(query, skip))
          : fetchProducts(query, skip, controller.signal));
        if (version.current !== id || controller.signal.aborted) return;
        offset.current = skip + page.products.length;
        endReached.current = page.products.length === 0 || offset.current >= page.total;
        setSnapshot((previous) => ({
          key,
          items:
            kind === 'more' && previous.key === key
              ? mergeProducts(previous.items, page.products)
              : page.products,
          total: page.total,
          phase: 'idle',
          error: '',
          hasMore: !endReached.current,
        }));
      } catch (err) {
        if (version.current === id && (!controller.signal.aborted || timedOut)) {
          const error = timedOut
            ? 'La solicitud tardó demasiado. Vuelve a intentar.'
            : err instanceof Error
              ? err.message
              : 'No se pudo conectar.';
          setSnapshot((previous) => ({
            key,
            items: previous.key === key ? previous.items : [],
            total: previous.key === key ? previous.total : 0,
            phase: 'idle',
            error,
            hasMore: !endReached.current,
          }));
        }
      } finally {
        clearTimeout(timeout);
        if (version.current === id) busy.current = false;
      }
    },
    [query, demo, key],
  );

  useEffect(() => {
    offset.current = 0;
    endReached.current = false;
    void load('loading');
    const controller = request.current;
    return () => controller?.abort();
  }, [load]);

  // Derive the loading view for a new query instead of resetting state inside an effect.
  const current: Snapshot =
    snapshot.key === key
      ? snapshot
      : {
          key,
          items: [],
          total: 0,
          phase: 'loading',
          error: '',
          hasMore: false,
        };
  function refresh() {
    setSnapshot((previous) => ({
      ...previous,
      phase: 'refreshing',
      error: '',
    }));
    return load('refreshing');
  }
  function more() {
    if (busy.current || endReached.current) return;
    setSnapshot((previous) => ({ ...previous, phase: 'more' }));
    return load('more');
  }
  return { ...current, refresh, more };
}
