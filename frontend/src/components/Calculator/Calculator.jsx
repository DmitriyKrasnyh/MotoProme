import { useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { fmt, pmt, getRate } from '../../utils/format.js';
import styles from './Calculator.module.css';

const TERMS = [12, 24, 36, 48, 60, 84];

export default function Calculator() {
  const { openApp } = useApp();
  const [price, setPrice] = useState(1200000);
  const [dp, setDp] = useState(240000);
  const [term, setTerm] = useState(36);

  const principal = Math.max(price - dp, 0);
  const rate = getRate(term);
  const monthly = Math.round(pmt(principal, rate / 12, term));
  const total = monthly * term;
  const overpay = total - principal;
  const dpPercent = Math.round((dp / price) * 100);

  return (
    <section className={`section ${styles.calculator}`} id="calculator">
      <div className="section-header">
        <div className="section-eyebrow">Кредитный калькулятор</div>
        <h2 className="section-title">Рассчитай <span>платёж</span></h2>
        <p className="section-sub">Быстрый расчёт ежемесячного платежа. Финальные условия — у менеджера.</p>
      </div>
      <div className={styles.grid}>
        <div>
          <div className={styles.field}>
            <div className={styles.label}>Стоимость мотоцикла <span>{fmt(price)} ₽</span></div>
            <input
              className={styles.slider}
              type="range" min="150000" max="3000000" step="10000"
              value={price}
              onChange={e => setPrice(parseInt(e.target.value))}
            />
          </div>
          <div className={styles.field}>
            <div className={styles.label}>Первоначальный взнос <span>{fmt(dp)} ₽ ({dpPercent}%)</span></div>
            <input
              className={styles.slider}
              type="range" min="0" max="1500000" step="10000"
              value={dp}
              onChange={e => setDp(parseInt(e.target.value))}
            />
          </div>
          <div className={styles.field}>
            <div className={styles.label}>Срок кредита</div>
            <div className={styles.termOptions}>
              {TERMS.map(months => (
                <button
                  key={months}
                  className={`${styles.termBtn} ${term === months ? styles.active : ''}`}
                  onClick={() => setTerm(months)}
                >
                  {months} мес
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.result}>
          <div className={styles.resultMain}>
            <div className={styles.resultLabel}>Ежемесячный платёж</div>
            <div className={styles.resultAmount}>{fmt(monthly)} ₽</div>
            <div className={styles.resultSub}>рублей в месяц</div>
          </div>
          <div className={styles.details}>
            <div className={styles.row}><span className={styles.rowKey}>Сумма кредита</span><span className={styles.rowVal}>{fmt(principal)} ₽</span></div>
            <div className={styles.row}><span className={styles.rowKey}>Переплата</span><span className={`${styles.rowVal} ${styles.accent}`}>{fmt(overpay)} ₽</span></div>
            <div className={styles.row}><span className={styles.rowKey}>Процентная ставка</span><span className={styles.rowVal}>{(rate * 100).toFixed(1)}%</span></div>
          </div>
          <button className="btn-primary" style={{ width: '100%' }} onClick={() => openApp(null)}>Оформить заявку</button>
        </div>
      </div>
    </section>
  );
}
