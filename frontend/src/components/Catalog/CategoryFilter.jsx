import { useApp } from '../../context/AppContext.jsx';
import styles from './Catalog.module.css';

const CATEGORIES = [
  { value: 'all', label: 'Все' },
  { value: 'favorites', label: '♥ Избранное' },
  { value: 'sport', label: 'Спорт' },
  { value: 'naked', label: 'Naked' },
  { value: 'cruiser', label: 'Круизеры' },
  { value: 'adventure', label: 'Эндуро-турер' },
  { value: 'enduro', label: 'Эндуро' },
  { value: 'scooter', label: 'Скутеры' }
];

export default function CategoryFilter() {
  const { filters, updateFilter, favoriteIds } = useApp();

  return (
    <div className={styles.catFilter}>
      {CATEGORIES.map(c => (
        <button
          key={c.value}
          className={`${styles.catBtn} ${filters.cat === c.value ? styles.active : ''}`}
          onClick={() => updateFilter('cat', c.value)}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}
