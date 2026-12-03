import type { StoreIconProps } from './StoreIcon.types';
import styles from './StoreIcon.module.css';

export function StoreIcon({ initial }: StoreIconProps) {
  return <span className={styles.icon} aria-hidden="true">{initial}</span>;
}
