import { useState } from 'react';
import { Timestamp } from '../Timestamp/Timestamp';
import { catalogCount, lastClassifiedAt, lastSyncedAt, unclassifiedCount } from './CatalogInfo.const';
import styles from './CatalogInfo.module.css';

export function CatalogInfo() {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.panel}>
      <button
        className={styles.toggle}
        type="button"
        aria-expanded={open}
        aria-controls="catalog-metadata-content"
        onClick={() => { setOpen((value) => !value); }}
      >
        Інфо
        <span className={styles.chevron} aria-hidden="true" />
      </button>
      <div id="catalog-metadata-content" className={styles.content} inert={!open}>
        <div>
          <dl className={styles.updates} aria-label="Показники каталогу, час за Києвом">
            <div>
              <dt>Синхронізація</dt>
              <dd><Timestamp value={lastSyncedAt} /></dd>
            </div>
            <div>
              <dt>Класифікація</dt>
              <dd><Timestamp value={lastClassifiedAt} /></dd>
            </div>
            {unclassifiedCount > 0 && (
              <div>
                <dt>Некласифіковані</dt>
                <dd className={styles.count}>{unclassifiedCount} із {catalogCount}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  );
}
