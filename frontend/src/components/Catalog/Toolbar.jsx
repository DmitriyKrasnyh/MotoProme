import { useApp } from '../../context/AppContext.jsx';
import { pluralize } from '../../utils/format.js';
import styles from './Catalog.module.css';

export default function Toolbar({ advOpen, onToggleAdv }) {
  const { filters, updateFilter, filteredBikes } = useApp();

  return (
    <div className={styles.toolbar}>
      <div className={styles.searchWrap}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Поиск по бренду или модели…"
          value={filters.search}
          onChange={e => updateFilter('search', e.target.value.toLowerCase().trim())}
        />
      </div>
      <select
        className={styles.sortSelect}
        value={filters.sort}
        onChange={e => updateFilter('sort', e.target.value)}
      >
        <option value="popular">По популярности</option>
        <option value="price-asc">Цена: по возрастанию</option>
        <option value="price-desc">Цена: по убыванию</option>
        <option value="new">Новинки</option>
        <option value="power">По мощности</option>
      </select>
      <button
        className={`${styles.advToggle} ${advOpen ? styles.active : ''}`}
        onClick={onToggleAdv}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="14" y2="12" />
          <line x1="4" y1="18" x2="10" y2="18" />
        </svg>
        Фильтры
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <span className={styles.resultsCount}>
        {pluralize(filteredBikes.length, 'мотоцикл', 'мотоцикла', 'мотоциклов')}
      </span>
    </div>
  );
}
