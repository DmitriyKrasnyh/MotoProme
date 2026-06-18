import { useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import styles from './TradeIn.module.css';

const CONDITION = [
  { value: 'excellent', label: 'Отличное', coef: 0.85 },
  { value: 'good', label: 'Хорошее', coef: 0.75 },
  { value: 'fair', label: 'Среднее', coef: 0.60 },
  { value: 'poor', label: 'Требует ремонта', coef: 0.40 },
];

function estimate(price, year, condition) {
  const age = new Date().getFullYear() - year;
  const depreciation = Math.max(0.3, 1 - age * 0.07);
  const condCoef = CONDITION.find(c => c.value === condition)?.coef || 0.7;
  return Math.round(price * depreciation * condCoef);
}

export default function TradeIn() {
  const { openApp } = useApp();
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(new Date().getFullYear() - 3);
  const [price, setPrice] = useState(800000);
  const [condition, setCondition] = useState('good');
  const [result, setResult] = useState(null);

  function handleCalc(e) {
    e.preventDefault();
    const est = estimate(price, year, condition);
    const low = Math.round(est * 0.9);
    const high = Math.round(est * 1.1);
    setResult({ low, high, brand, model });
  }

  return (
    <section className={`section ${styles.section}`} id="trade-in">
      <div className="section-header">
        <div className="section-eyebrow">Трейд-ин</div>
        <h2 className="section-title">Сдайте старый — <span>получите скидку</span></h2>
        <p className="section-sub">Оцените стоимость вашего мотоцикла онлайн. Результат — предварительная оценка, финальная цена определяется при осмотре.</p>
      </div>

      <div className={styles.layout}>
        <form className={styles.form} onSubmit={handleCalc}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label>Марка</label>
              <input className={styles.input} placeholder="Yamaha" value={brand} onChange={e => setBrand(e.target.value)} required />
            </div>
            <div className={styles.field}>
              <label>Модель</label>
              <input className={styles.input} placeholder="MT-07" value={model} onChange={e => setModel(e.target.value)} required />
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.field}>
              <label>Год выпуска</label>
              <input className={styles.input} type="number" min="2000" max={new Date().getFullYear()} value={year} onChange={e => setYear(Number(e.target.value))} />
            </div>
            <div className={styles.field}>
              <label>Примерная цена нового (₽)</label>
              <input className={styles.input} type="number" min="100000" step="50000" value={price} onChange={e => setPrice(Number(e.target.value))} />
            </div>
          </div>
          <div className={styles.field}>
            <label>Состояние</label>
            <div className={styles.conditions}>
              {CONDITION.map(c => (
                <button key={c.value} type="button" className={`${styles.condBtn} ${condition === c.value ? styles.condActive : ''}`} onClick={() => setCondition(c.value)}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          <button className="btn-primary" type="submit" style={{ width: '100%' }}>
            Оценить стоимость
          </button>
        </form>

        {result && (
          <div className={styles.result}>
            <div className={styles.resultLabel}>Предварительная оценка</div>
            <div className={styles.resultBike}>{result.brand} {result.model}</div>
            <div className={styles.resultRange}>
              <span className={styles.resultPrice}>{result.low.toLocaleString('ru-RU')} — {result.high.toLocaleString('ru-RU')} ₽</span>
            </div>
            <p className={styles.resultNote}>Точная оценка — при осмотре в нашем салоне</p>
            <button className="btn-primary" onClick={() => openApp(null)} style={{ width: '100%', marginTop: 16 }}>
              Записаться на оценку
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
