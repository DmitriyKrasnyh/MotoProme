import { useApp } from '../../context/AppContext.jsx';
import { fmt } from '../../utils/format.js';
import useFocusTrap from '../../hooks/useFocusTrap.js';
import styles from './CompareModal.module.css';

const ROWS = [
  { key: 'price', label: 'Цена', fmt: v => fmt(v) + ' ₽', bestIs: 'min' },
  { key: 'year', label: 'Год', fmt: v => v, bestIs: 'max' },
  { key: 'cc', label: 'Объём (см³)', fmt: v => v, bestIs: null },
  { key: 'hp', label: 'Мощность (л.с.)', fmt: v => v, bestIs: 'max' },
  { key: 'kg', label: 'Масса (кг)', fmt: v => v, bestIs: 'min' },
  { key: 'topSpeed', label: 'Макс. скорость', fmt: v => v + ' км/ч', bestIs: 'max' },
  { key: 'accel', label: 'Разгон 0–100 (с)', fmt: v => v, bestIs: 'min' },
  { key: 'tank', label: 'Бак (л)', fmt: v => v, bestIs: 'max' }
];

export default function CompareModal() {
  const { bikes, compareIds, compareModalOpen, closeCompareModal } = useApp();
  const trapRef = useFocusTrap(compareModalOpen);

  if (!compareModalOpen) return null;

  const cb = compareIds.map(id => bikes.find(b => b.id === id)).filter(Boolean);
  if (cb.length < 2) return null;

  const best = {
    price: Math.min(...cb.map(b => b.price)),
    year: Math.max(...cb.map(b => b.year)),
    hp: Math.max(...cb.map(b => b.hp)),
    kg: Math.min(...cb.map(b => b.kg)),
    topSpeed: Math.max(...cb.map(b => b.topSpeed)),
    accel: Math.min(...cb.map(b => b.accel)),
    tank: Math.max(...cb.map(b => b.tank))
  };

  return (
    <div ref={trapRef} className="modal-overlay open" role="dialog" aria-modal="true" aria-label="Сравнение мотоциклов" onClick={e => e.target.classList.contains('modal-overlay') && closeCompareModal()}>
      <div className={`modal-box ${styles.box}`}>
        <div className="modal-header">
          <div className="modal-title">Сравнение мотоциклов</div>
          <button className="modal-close" onClick={closeCompareModal} aria-label="Закрыть">✕</button>
        </div>
        <div className="modal-body">
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Параметр</th>
                  {cb.map(b => (
                    <th key={b.id}>
                      <img className={styles.bikeImg} src={b.img} alt={b.name} />
                      <div className={styles.bikeName}>{b.brand} {b.name}</div>
                      <div className={styles.bikePrice}>{fmt(b.price)} ₽</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(row => (
                  <tr key={row.key}>
                    <td className={styles.rowLabel}>{row.label}</td>
                    {cb.map(b => {
                      const isBest = row.bestIs && best[row.key] === b[row.key];
                      return (
                        <td key={b.id} className={isBest ? styles.best : ''}>{row.fmt(b[row.key])}</td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
