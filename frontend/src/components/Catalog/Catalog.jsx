import { useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import Toolbar from './Toolbar.jsx';
import AdvPanel from './AdvPanel.jsx';
import CategoryFilter from './CategoryFilter.jsx';
import BikeGrid from './BikeGrid.jsx';
import styles from './Catalog.module.css';

export default function Catalog() {
  const [advOpen, setAdvOpen] = useState(false);
  const { openApp } = useApp();

  return (
    <section className={`section ${styles.catalog}`} id="catalog">
      <div className="section-header">
        <div className="section-eyebrow">Каталог</div>
        <h2 className="section-title">Найди свой <span>мотоцикл</span></h2>
        <p className="section-sub">Фильтруй по категории, мощности и бюджету — найдём идеальный вариант за минуты.</p>
      </div>

      <Toolbar advOpen={advOpen} onToggleAdv={() => setAdvOpen(o => !o)} />
      <AdvPanel open={advOpen} />
      <CategoryFilter />
      <BikeGrid />

      <div className={styles.consultHint}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <span>
          Не нашли нужный мотоцикл?{' '}
          <button className={styles.consultLink} onClick={() => openApp(null)}>
            Напишите консультанту
          </button>{' '}
          — подберём и привезём под заказ.
        </span>
      </div>
    </section>
  );
}
