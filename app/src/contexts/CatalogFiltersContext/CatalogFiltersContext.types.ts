import type { CatalogRow, Tag } from '../../catalog';

export interface CatalogFiltersContextValue {
  query: string;
  selected: readonly Tag[];
  filtered: readonly CatalogRow[];
  visibleCount: number;
  showMore: () => void;
  canReset: boolean;
  setQuery: (query: string) => void;
  addTag: (tag: Tag) => void;
  removeTag: (tag: Tag) => void;
  reset: () => void;
}
