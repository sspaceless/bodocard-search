import { createContext, useContext, useState, type PropsWithChildren } from 'react';
import { catalog, normalize, type Tag } from '../../catalog';
import type { CatalogFiltersContextValue } from './CatalogFiltersContext.types';

const CatalogFiltersContext = createContext<CatalogFiltersContextValue | null>(null);

export function CatalogFiltersProvider({ children }: PropsWithChildren) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Tag[]>([]);

  const words = normalize(query).trim().split(/\s+/).filter(Boolean);

  const filtered = catalog.filter((row) =>
    (selected.length === 0 || selected.some((tag) => row.tags.includes(tag))) &&
    words.every((word) => row.searchText.includes(word)),
  );

  function addTag(tag: Tag) {
    setSelected((current) => current.includes(tag) ? current : [...current, tag]);
  }

  function removeTag(tag: Tag) {
    setSelected((current) => current.filter((item) => item !== tag));
  }

  function reset() {
    setQuery('');
    setSelected([]);
  }

  const value: CatalogFiltersContextValue = {
    query,
    selected,
    filtered,
    canReset: words.length > 0 || selected.length > 0,
    setQuery,
    addTag,
    removeTag,
    reset,
  };

  return <CatalogFiltersContext.Provider value={value}>{children}</CatalogFiltersContext.Provider>;
}

export function useCatalogFilters() {
  const value = useContext(CatalogFiltersContext);
  if (!value) throw new Error('useCatalogFilters requires CatalogFiltersProvider');
  return value;
}
