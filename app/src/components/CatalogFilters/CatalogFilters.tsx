import { catalog, catalogTags } from '../../catalog';
import { useCatalogFilters } from '../../contexts/CatalogFiltersContext/CatalogFiltersContext';
import { TagButton } from '../TagButton/TagButton';
import styles from './CatalogFilters.module.css';

function observeActions(panel: HTMLDivElement | null) {
  const content = panel?.firstElementChild;
  if (!panel || !content || typeof ResizeObserver === 'undefined') return;

  const updateHeight = () => {
    panel.style.blockSize = `${String(content.getBoundingClientRect().height)}px`;
  };

  updateHeight();
  const observer = new ResizeObserver(updateHeight);
  observer.observe(content);
  return () => { observer.disconnect(); };
}

export function CatalogFilters() {
  const {
    query,
    selected,
    filtered,
    visibleCount,
    canReset,
    setQuery,
    addTag,
    removeTag,
    reset,
  } = useCatalogFilters();

  return (
    <>
      <section className={styles.controls} aria-label="Пошук і фільтри">
        <label>
          Назва або тег
          <input
            type="search"
            placeholder="Наприклад, ROZETKA або кава"
            value={query}
            onChange={(event) => { setQuery(event.currentTarget.value); }}
          />
        </label>
        <label className={styles.tagField}>
          <span>Теги</span>
          <select
            value=""
            onChange={(event) => {
              const tag = catalogTags.find((item) => item.label === event.currentTarget.value);
              if (tag) addTag(tag);
            }}
          >
            <option value="">Обрати тег</option>
            {catalogTags.map((tag) => (
              <option key={tag.label} value={tag.label} disabled={selected.includes(tag)}>{tag.label}</option>
            ))}
          </select>
        </label>
        <div className={styles.actionsPanel} ref={observeActions}>
          <div>
            {canReset && (
              <div className={styles.actions}>
                {selected.length > 0 && (
                  <div className={styles.filters} role="group" aria-label="Вибрані фільтри">
                    {selected.map((tag) => (
                      <TagButton
                        key={tag.label}
                        tag={tag}
                        removable
                        onClick={() => { removeTag(tag); }}
                      />
                    ))}
                  </div>
                )}
                <button className={styles.reset} type="button" onClick={reset}>
                  Скинути фільтри
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
      <div className={styles.bar}>
        <p role="status">Показано {visibleCount} з {filtered.length} · У каталозі {catalog.length}</p>
      </div>
    </>
  );
}
