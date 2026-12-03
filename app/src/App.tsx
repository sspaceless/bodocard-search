import styles from './App.module.css';
import { CatalogFilters } from './components/CatalogFilters/CatalogFilters';
import { CatalogFooter } from './components/CatalogFooter/CatalogFooter';
import { CatalogInfo } from './components/CatalogInfo/CatalogInfo';
import { CatalogResults } from './components/CatalogResults/CatalogResults';
import { ThemeSwitch } from './components/ThemeSwitch/ThemeSwitch';
import { CatalogFiltersProvider } from './contexts/CatalogFiltersContext/CatalogFiltersContext';

export function App() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>Каталог партнерів BODOCARD</h1>
          <p>Знайдіть мережу за назвою або тегами.</p>
        </div>
        <ThemeSwitch />
      </header>
      <CatalogFiltersProvider>
        <CatalogFilters />
        <CatalogResults />
      </CatalogFiltersProvider>
      <CatalogInfo />
      <CatalogFooter />
    </main>
  );
}
