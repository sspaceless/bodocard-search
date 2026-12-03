import { catalogDateFormat } from './Timestamp.const';
import type { TimestampProps } from './Timestamp.types';
import styles from './Timestamp.module.css';

export function Timestamp({ value }: TimestampProps) {
  if (!value || Number.isNaN(Date.parse(value))) return 'Ще не зафіксовано';
  return <time className={styles.time} dateTime={value}>{catalogDateFormat.format(new Date(value))}</time>;
}
