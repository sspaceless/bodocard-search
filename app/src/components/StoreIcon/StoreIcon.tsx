import { useState } from 'react';
import { faviconFallbackEndpoint } from './StoreIcon.const';
import type { StoreIconProps } from './StoreIcon.types';
import styles from './StoreIcon.module.css';

export function StoreIcon({ initial, site }: StoreIconProps) {
  const [imageAttempt, setImageAttempt] = useState(0);
  const src = site && [
    new URL('/favicon.ico', site.origin).href,
    `${faviconFallbackEndpoint}?domain=${encodeURIComponent(site.hostname)}&sz=64`,
  ][imageAttempt];

  return (
    <span className={styles.icon} aria-hidden="true">
      {initial}
      {src && (
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => { setImageAttempt(imageAttempt + 1); }}
        />
      )}
    </span>
  );
}
