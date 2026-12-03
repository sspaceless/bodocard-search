import { useCatalogFilters } from '../../contexts/CatalogFiltersContext/CatalogFiltersContext';
import { StoreCard } from '../StoreCard/StoreCard';
import styles from './CatalogResults.module.css';

export function CatalogResults() {
  const { filtered, selected, addTag } = useCatalogFilters();

  if (filtered.length === 0) {
    return (
      <p className={styles.empty}>Мереж за цими умовами не знайдено. Спробуйте змінити пошук або зняти фільтр.</p>
    );
  }

  return (
    <div className={styles.cards}>
      {filtered.map((row) => <StoreCard key={row.id} row={row} selected={selected} addTag={addTag} />)}
    </div>
  );
}
