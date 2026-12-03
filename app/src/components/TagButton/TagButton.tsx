import type { CSSProperties } from 'react';
import type { TagButtonProps } from './TagButton.types';
import styles from './TagButton.module.css';

export function TagButton({ tag, selected, removable = false, onClick }: TagButtonProps) {
  return (
    <button
      type="button"
      className={removable ? `${styles.tag} ${styles.remove}` : styles.tag}
      style={{ '--tag-color': tag.color } as CSSProperties}
      aria-label={removable ? `Зняти фільтр «${tag.label}»` : undefined}
      aria-disabled={selected ? true : undefined}
      title={removable ? undefined : tag.label}
      onClick={onClick}
    >
      {removable ? `${tag.label} ×` : tag.label}
    </button>
  );
}
