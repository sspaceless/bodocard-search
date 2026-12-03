import { useCatalogFilters } from '../../contexts/CatalogFiltersContext/CatalogFiltersContext';
import { StoreCard } from '../StoreCard/StoreCard';
import styles from './CatalogResults.module.css';

export function CatalogResults() {
  const { filtered, visibleCount, showMore, selected, addTag } = useCatalogFilters();

  if (filtered.length === 0) {
    return (
      <p className={styles.empty}>Мереж за цими умовами не знайдено. Спробуйте змінити пошук або зняти фільтр.</p>
    );
  }

  return (
    <>
      <div className={styles.cards}>
        {filtered.slice(0, visibleCount).map((row) => (
          <StoreCard key={row.id} row={row} selected={selected} addTag={addTag} />
        ))}
      </div>
      {visibleCount < filtered.length && (
        <button className={styles.more} type="button" onClick={showMore}>Показати ще</button>
      )}
    </>
  );
}
