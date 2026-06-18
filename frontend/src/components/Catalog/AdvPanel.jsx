import { useApp, PRICE_MAX } from '../../context/AppContext.jsx';
import { fmt } from '../../utils/format.js';
import styles from './Catalog.module.css';

export default function AdvPanel({ open }) {
  const { filters, updateFilter } = useApp();
  const { minPrice, maxPrice, engine, power } = filters;

  function handleMinChange(e) {
    let value = parseInt(e.target.value);
    if (value > maxPrice - 50000) value = maxPrice - 50000;
    updateFilter('minPrice', value);
  }

  function handleMaxChange(e) {
    let value = parseInt(e.target.value);
    if (value < minPrice + 50000) value = minPrice + 50000;
    updateFilter('maxPrice', value);
  }

  return (
    <div className={`${styles.advPanel} ${open ? styles.open : ''}`}>
      <div className={styles.advGroup}>
        <label>Цена</label>
        <div className={styles.priceLabels}>
          <span>{fmt(minPrice)} ₽</span>
          <span>{fmt(maxPrice)} ₽</span>
        </div>
        <div className={styles.priceSliderTrack}>
          <div
            className={styles.priceSliderFill}
            style={{
              left: `${(minPrice / PRICE_MAX) * 100}%`,
              width: `${((maxPrice - minPrice) / PRICE_MAX) * 100}%`
            }}
          />
          <div className={styles.priceSliderInputs}>
            <input type="range" min="0" max={PRICE_MAX} step="10000" value={minPrice} onChange={handleMinChange} />
            <input type="range" min="0" max={PRICE_MAX} step="10000" value={maxPrice} onChange={handleMaxChange} />
          </div>
        </div>
      </div>
      <div className={styles.advGroup}>
        <label>Объём двигателя</label>
        <select className={styles.advSelect} value={engine} onChange={e => updateFilter('engine', e.target.value)}>
          <option value="all">Любой</option>
          <option value="0-400">До 400 см³</option>
          <option value="401-700">401–700 см³</option>
          <option value="701-1000">701–1000 см³</option>
          <option value="1001+">Свыше 1000 см³</option>
        </select>
      </div>
      <div className={styles.advGroup}>
        <label>Мощность</label>
        <select className={styles.advSelect} value={power} onChange={e => updateFilter('power', e.target.value)}>
          <option value="all">Любая</option>
          <option value="0-50">До 50 л.с.</option>
          <option value="51-100">51–100 л.с.</option>
          <option value="101-150">101–150 л.с.</option>
          <option value="151+">Свыше 150 л.с.</option>
        </select>
      </div>
    </div>
  );
}
