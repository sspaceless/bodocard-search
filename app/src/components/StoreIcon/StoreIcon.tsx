import { useState } from 'react';
import type { StoreIconProps } from './StoreIcon.types';
import styles from './StoreIcon.module.css';

declare const __FAVICON_HOSTS__: readonly string[];

const faviconHosts = new Set(__FAVICON_HOSTS__);

export function StoreIcon({ initial, hostname }: StoreIconProps) {
  const [failed, setFailed] = useState(false);

  return (
    <span className={styles.icon} aria-hidden="true">
      {initial}
      {hostname && faviconHosts.has(hostname) && !failed && (
        <img
          src={`./favicons/${hostname}.png`}
          alt=""
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          onError={() => { setFailed(true); }}
        />
      )}
    </span>
  );
}
