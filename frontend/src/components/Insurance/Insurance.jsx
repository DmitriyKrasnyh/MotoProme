import { useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import styles from './Insurance.module.css';

const AGE_COEF = { '18-22': 1.8, '23-30': 1.1, '31-50': 1.0, '51+': 1.05 };
const EXP_COEF = { '0-2': 1.7, '3-5': 1.2, '6-10': 1.0, '10+': 0.95 };
const BASE_OSAGO = 2600;
const KASKO_RATE = 0.045;

function calcOsago(hp, age, exp) {
  const hpCoef = hp <= 50 ? 0.6 : hp <= 100 ? 1.0 : hp <= 150 ? 1.4 : 1.6;
  return Math.round(BASE_OSAGO * hpCoef * (AGE_COEF[age] || 1) * (EXP_COEF[exp] || 1));
}

function calcKasko(price, age, exp) {
  const risk = (AGE_COEF[age] || 1) * (EXP_COEF[exp] || 1);
  return Math.round(price * KASKO_RATE * risk);
}

export default function Insurance() {
  const { openApp } = useApp();
  const [hp, setHp] = useState(100);
  const [price, setPrice] = useState(800000);
  const [age, setAge] = useState('23-30');
  const [exp, setExp] = useState('3-5');
  const [result, setResult] = useState(null);

  function handleCalc(e) {
    e.preventDefault();
    setResult({
      osago: calcOsago(hp, age, exp),
      kasko: calcKasko(price, age, exp),
    });
  }

  return (
    <section className={`section ${styles.section}`}>
      <div className="section-header">
        <div className="section-eyebrow">Страхование</div>
        <h2 className="section-title">Оцените стоимость <span>ОСАГО и КАСКО</span></h2>
        <p className="section-sub">Предварительный расчёт — точная стоимость зависит от страховой компании и вашей истории.</p>
      </div>

      <div className={styles.layout}>
        <form className={styles.form} onSubmit={handleCalc}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label>Мощность (л.с.)</label>
              <input className={styles.input} type="number" min="20" max="300" value={hp} onChange={e => setHp(Number(e.target.value))} />
            </div>
            <div className={styles.field}>
              <label>Стоимость мотоцикла (₽)</label>
              <input className={styles.input} type="number" min="100000" step="50000" value={price} onChange={e => setPrice(Number(e.target.value))} />
            </div>
          </div>
          <div className={styles.row}>
            <div className={styles.field}>
              <label>Возраст водителя</label>
              <div className={styles.chips}>
                {Object.keys(AGE_COEF).map(k => (
                  <button key={k} type="button" className={`${styles.chip} ${age === k ? styles.chipActive : ''}`} onClick={() => setAge(k)}>{k}</button>
                ))}
              </div>
            </div>
            <div className={styles.field}>
              <label>Стаж (лет)</label>
              <div className={styles.chips}>
                {Object.keys(EXP_COEF).map(k => (
                  <button key={k} type="button" className={`${styles.chip} ${exp === k ? styles.chipActive : ''}`} onClick={() => setExp(k)}>{k}</button>
                ))}
              </div>
            </div>
          </div>
          <button className="btn-primary" type="submit" style={{ width: '100%' }}>Рассчитать</button>
        </form>

        {result && (
          <div className={styles.result}>
            <div className={styles.resultCard}>
              <span className={styles.resultLabel}>ОСАГО</span>
              <span className={styles.resultPrice}>~{result.osago.toLocaleString('ru-RU')} ₽/год</span>
              <span className={styles.resultNote}>Обязательное страхование</span>
            </div>
            <div className={styles.resultCard}>
              <span className={styles.resultLabel}>КАСКО</span>
              <span className={styles.resultPrice}>~{result.kasko.toLocaleString('ru-RU')} ₽/год</span>
              <span className={styles.resultNote}>Добровольное, от угона и ущерба</span>
            </div>
            <p className={styles.resultDisclaimer}>Расчёт приблизительный. Поможем подобрать лучшее предложение от партнёров.</p>
            <button className="btn-outline" onClick={() => openApp(null)} style={{ width: '100%' }}>Помочь с оформлением</button>
          </div>
        )}
      </div>
    </section>
  );
}
