import { useCallback, useEffect, useState } from 'react';
import { isFavorites } from '../../services/catalog/product.service.ts';
import type { Product } from '../../contracts/catalog/product.ts';
import { useCatalog } from './use-catalog.ts';
import { usePersistentState } from '../storage/use-persistent-state.ts';

const initialFavorites: Product[] = [];

/**
 * Coordinate catalog state, selectors and user actions outside presentation components.
 */
export function useCatalogScreen() {
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [demo, setDemo] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const favorites = usePersistentState('field.favorites.v1', initialFavorites, isFavorites);
  const catalog = useCatalog(query, demo);
  useEffect(() => {
    const timer = setTimeout(() => setQuery(search.trim()), 350);
    return () => clearTimeout(timer);
  }, [search]);
  const open = useCallback((product: Product) => setSelected(product), []);
  const saved = selected ? favorites.value.some((p) => p.id === selected.id) : false;
  const visible = savedOnly
    ? favorites.value.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
    : catalog.items;

  function toggleFavorite() {
    if (!selected) return;
    favorites.update((current) =>
      saved ? current.filter((p) => p.id !== selected.id) : [...current, selected],
    );
  }
  return {
    search,
    setSearch,
    query,
    setQuery,
    demo,
    setDemo,
    savedOnly,
    setSavedOnly,
    selected,
    setSelected,
    favorites,
    catalog,
    open,
    saved,
    visible,
    toggleFavorite,
  };
}
