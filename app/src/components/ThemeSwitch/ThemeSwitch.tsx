import { useSyncExternalStore } from 'react';
import { themeOptions, themeStorageKey } from './ThemeSwitch.const';
import type { ThemeMode } from './ThemeSwitch.types';
import styles from './ThemeSwitch.module.css';

function readTheme(): ThemeMode {
  const saved = document.documentElement.dataset.theme;
  return saved === 'light' || saved === 'dark' ? saved : 'system';
}

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  return () => { observer.disconnect(); };
}

function applyTheme(next: ThemeMode) {
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem(themeStorageKey, next);
  } catch {
    // The current selection still applies if storage is unavailable.
  }
}

export function ThemeSwitch() {
  const mode = useSyncExternalStore(subscribeToTheme, readTheme, () => 'system');

  function changeTheme(next: ThemeMode) {
    if (
      typeof document.startViewTransition === 'function' &&
      matchMedia('(prefers-reduced-motion: no-preference)').matches
    ) {
      document.startViewTransition(() => { applyTheme(next); });
      return;
    }

    applyTheme(next);
  }

  return (
    <div className={styles.theme} role="radiogroup" aria-label="Тема" data-mode={mode}>
      <span className={styles.slider} aria-hidden="true" />
      {themeOptions.map(({ value, label, icon }) => (
        <label key={value} className={styles.option} title={label}>
          <input
            type="radio"
            name="catalog-theme"
            value={value}
            aria-label={label}
            checked={mode === value}
            onChange={() => { changeTheme(value); }}
          />
          <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
            <path d={icon} />
          </svg>
        </label>
      ))}
    </div>
  );
}
