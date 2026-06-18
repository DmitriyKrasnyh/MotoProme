import { useApp } from '../../context/AppContext.jsx';
import styles from './Catalog.module.css';

export default function EmptyState() {
  const { openApp } = useApp();

  return (
    <div className={styles.emptyState}>
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <h3>Ничего не найдено</h3>
      <p>Попробуйте изменить параметры фильтра</p>
      <p className={styles.emptyHint}>
        Не нашли нужный мотоцикл?{' '}
        <button className={styles.emptyLink} onClick={() => openApp(null)}>
          Спросите у консультанта
        </button>{' '}
        — поможем подобрать и привезти именно тот, который вам нужен.
      </p>
    </div>
  );
}
