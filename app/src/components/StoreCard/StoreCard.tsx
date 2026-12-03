import { useCallback, useId, useState } from 'react';
import { TagButton } from '../TagButton/TagButton';
import { StoreIcon } from '../StoreIcon/StoreIcon';
import { externalLinkProps } from './StoreCard.const';
import type { StoreCardProps } from './StoreCard.types';
import styles from './StoreCard.module.css';

export function StoreCard({ row, selected, addTag }: StoreCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [visibleTagCount, setVisibleTagCount] = useState(row.tags.length);
  const tagsId = useId();
  const tagCount = row.tags.length;

  const observeTags = useCallback((container: HTMLDivElement | null) => {
    if (!container || expanded || tagCount < 2) return;

    const tags = Array.from(container.children);
    const measure = () => {
      const firstRowTop = tags[0]?.getBoundingClientRect().top;
      setVisibleTagCount(tags.filter((tag) => tag.getBoundingClientRect().top === firstRowTop).length);
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    tags.forEach((tag) => { observer.observe(tag); });
    return () => { observer.disconnect(); };
  }, [expanded, tagCount]);

  const hiddenTagCount = expanded ? 0 : tagCount - visibleTagCount;
  const canExpand = expanded || hiddenTagCount > 0;
  const site = row.website ? new URL(row.website) : null;
  const initial = (/[\p{L}\p{N}]/u.exec(row.displayLabel))?.[0].toLocaleUpperCase('uk') ?? '•';

  return (
    <article className={styles.card}>
      <div className={styles.heading}>
        <h2 className={styles.title}>
          <StoreIcon initial={initial} hostname={site?.hostname} />
          {site ? (
            <a href={site.href} {...externalLinkProps}>
              {row.displayLabel}
              <svg className={styles.externalIcon} viewBox="0 0 16 16" aria-hidden="true">
                <path d="M9.5 2.5h4v4m0-4-6 6m4-1v5a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h5" />
              </svg>
            </a>
          ) : row.displayLabel}
        </h2>
        {canExpand && (
          <button
            className={styles.disclosure}
            type="button"
            aria-controls={tagsId}
            aria-expanded={expanded}
            aria-label={`${expanded ? 'Згорнути' : 'Розгорнути'} теги для ${row.displayLabel}${hiddenTagCount > 0 ? `. Сховано тегів: ${String(hiddenTagCount)}` : ''}`}
            onClick={() => { setExpanded(!expanded); }}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="m4 6 4 4 4-4" />
            </svg>
          </button>
        )}
      </div>
      <div className={styles.footer}>
        {row.tags.length > 0 && (
          <div className={styles.tags} id={tagsId} ref={observeTags} data-expanded={expanded}>
            {row.tags.map((tag, index) => (
              <div key={tag.label} className={styles.tagItem} data-hidden={!expanded && index >= visibleTagCount}>
                <TagButton tag={tag} selected={selected.includes(tag)} onClick={() => { addTag(tag); }} />
              </div>
            ))}
          </div>
        )}
        {hiddenTagCount > 0 && (
          <span className={styles.hiddenTagCount} data-count={`+${String(hiddenTagCount)}`} aria-hidden="true" />
        )}
        <a
          className={styles.activate}
          href={row.activationUrl}
          aria-label={`Активувати сертифікат для ${row.displayLabel}`}
          {...externalLinkProps}
        >
          Активувати
        </a>
      </div>
    </article>
  );
}
