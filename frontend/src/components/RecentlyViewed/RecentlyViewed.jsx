import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import { fmt } from '../../utils/format.js';
import styles from './RecentlyViewed.module.css';

export default function RecentlyViewed() {
  const { bikes } = useApp();
  const navigate = useNavigate();

  const recent = useMemo(() => {
    try {
      const ids = JSON.parse(localStorage.getItem('mp_recently_viewed') || '[]');
      return ids.map(id => bikes.find(b => b.id === id)).filter(Boolean).slice(0, 6);
    } catch { return []; }
  }, [bikes]);

  if (recent.length === 0) return null;

  return (
    <section className={`section ${styles.section}`}>
      <div className="section-header">
        <div className="section-eyebrow">Вы смотрели</div>
        <h2 className="section-title">Недавно <span>просмотренные</span></h2>
      </div>
      <div className={styles.grid}>
        {recent.map(b => (
          <div key={b.id} className={styles.card} onClick={() => navigate(`/bikes/${b.id}`)}>
            <img src={b.img} alt={`${b.brand} ${b.name}`} loading="lazy" />
            <div className={styles.info}>
              <span className={styles.brand}>{b.brand}</span>
              <span className={styles.name}>{b.name}</span>
              <span className={styles.price}>{fmt(b.price)} ₽</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
