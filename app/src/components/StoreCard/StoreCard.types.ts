import type { CatalogRow, Tag } from '../../catalog';

export interface StoreCardProps {
  row: CatalogRow;
  selected: readonly Tag[];
  addTag: (tag: Tag) => void;
}
