import { useApp } from '../../context/AppContext.jsx';
import styles from './CompareBar.module.css';

export default function CompareBar() {
  const { bikes, compareIds, toggleCompare, clearCompare, openCompareModal } = useApp();

  if (!compareIds.length) return null;

  const slots = Array.from({ length: 3 - compareIds.length });

  return (
    <div className={`${styles.bar} ${styles.show}`}>
      <span className={styles.label}>Сравнение</span>
      <div className={styles.chips}>
        {compareIds.map(id => {
          const bike = bikes.find(b => b.id === id);
          if (!bike) return null;
          return (
            <div className={styles.chip} key={id}>
              <img src={bike.img} alt={`${bike.brand} ${bike.name}`} />
              <span className={styles.chipName}>{bike.brand} {bike.name}</span>
              <button className={styles.chipRm} onClick={() => toggleCompare(id)}>×</button>
            </div>
          );
        })}
        {slots.map((_, i) => <div className={styles.slot} key={i}>+ добавить</div>)}
      </div>
      <div className={styles.actions}>
        <button className="btn-sm btn-sm-outline" onClick={clearCompare}>Очистить</button>
        <button className="btn-sm btn-sm-primary" onClick={openCompareModal}>Сравнить</button>
      </div>
    </div>
  );
}
