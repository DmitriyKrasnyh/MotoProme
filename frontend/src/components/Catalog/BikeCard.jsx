import { memo, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import { subscribeStockAlert } from '../../api/client.js';
import { fmt, pmt, stockInfo } from '../../utils/format.js';
import styles from './Catalog.module.css';

const BADGE_CLASS = {
  new: styles.badgeNew,
  hot: styles.badgeHot,
  sale: styles.badgeSale,
  popular: styles.badgePopular
};

const STOCK_CLASS = {
  'stock-green': styles.stockGreen,
  'stock-red': styles.stockRed,
  'stock-purple': styles.stockPurple
};

export default memo(function BikeCard({ bike, index }) {
  const { compareIds, toggleCompare, favoriteIds, toggleFavorite, openApp } = useApp();
  const navigate = useNavigate();
  const inCompare = compareIds.includes(bike.id);
  const isFav = favoriteIds.includes(bike.id);
  const stock = stockInfo(bike.stock);
  const monthly = fmt(Math.round(pmt(bike.price * 0.8, 0.149 / 12, 36)));

  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertEmail, setAlertEmail] = useState('');
  const [alertStatus, setAlertStatus] = useState(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setVisible(true);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  async function handleAlertSubmit(e) {
    e.preventDefault();
    e.stopPropagation();
    try {
      const res = await subscribeStockAlert(alertEmail, bike.id);
      setAlertStatus(res.message);
      setTimeout(() => { setAlertOpen(false); setAlertStatus(null); setAlertEmail(''); }, 2500);
    } catch (err) {
      setAlertStatus(err.message);
    }
  }

  function handleCardClick(e) {
    if (e.target.closest(`.${styles.compareToggle}`) || e.target.closest(`.${styles.favToggle}`) || e.target.closest(`.${styles.cardBtn}`) || e.target.closest(`.${styles.alertForm}`)) return;
    navigate(`/bikes/${bike.id}`);
  }

  return (
    <div
      ref={cardRef}
      className={`${styles.bikeCard} ${visible ? styles.visible : ''} ${inCompare ? styles.inCompare : ''}`}
      style={{ transitionDelay: `${index * 50}ms` }}
      onClick={handleCardClick}
    >
      <div className={styles.cardImgWrap}>
        <img src={bike.img} alt={bike.name} loading="lazy" />
        <div className={styles.cardBadges}>
          {bike.badges.map((b, i) => (
            <span key={i} className={`${styles.badge} ${BADGE_CLASS[b.type]}`}>{b.label}</span>
          ))}
        </div>
        <span className={`${styles.stockBadge} ${STOCK_CLASS[stock.className]}`}>{stock.label}</span>
        <button
          className={`${styles.favToggle} ${isFav ? styles.active : ''}`}
          title={isFav ? 'Убрать из избранного' : 'В избранное'}
          aria-label={isFav ? 'Убрать из избранного' : 'В избранное'}
          aria-pressed={isFav}
          onClick={() => toggleFavorite(bike.id)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill={isFav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <button
          className={`${styles.compareToggle} ${inCompare ? styles.active : ''}`}
          title={inCompare ? 'Убрать из сравнения' : 'Добавить к сравнению'}
          aria-label={inCompare ? 'Убрать из сравнения' : 'Добавить к сравнению'}
          aria-pressed={inCompare}
          onClick={() => toggleCompare(bike.id)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 20V10" />
            <path d="M12 20V4" />
            <path d="M6 20v-6" />
          </svg>
        </button>
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardBrand}>{bike.brand}</div>
        <div className={styles.cardName}>{bike.name}</div>
        <div className={styles.cardSpecs}>
          <div className={styles.cardSpec}>
            <div className={styles.cardSpecVal}>{bike.cc}</div>
            <div className={styles.cardSpecKey}>см³</div>
          </div>
          <div className={styles.cardSpec}>
            <div className={styles.cardSpecVal}>{bike.hp}</div>
            <div className={styles.cardSpecKey}>л.с.</div>
          </div>
          <div className={styles.cardSpec}>
            <div className={styles.cardSpecVal}>{bike.kg}</div>
            <div className={styles.cardSpecKey}>кг</div>
          </div>
        </div>
        <div className={styles.cardFooter}>
          <div>
            <div className={styles.cardPrice}>{fmt(bike.price)} ₽</div>
            <div className={styles.cardPriceSub}>от {monthly} ₽/мес</div>
          </div>
          {bike.stock === 0 ? (
            <button className={styles.cardBtnAlert} onClick={(e) => { e.stopPropagation(); setAlertOpen(o => !o); }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              Уведомить
            </button>
          ) : (
            <button className={styles.cardBtn} onClick={() => openApp(bike.id)}>Заявка</button>
          )}
        </div>
        {alertOpen && (
          <form className={styles.alertForm} onSubmit={handleAlertSubmit} onClick={e => e.stopPropagation()}>
            {alertStatus ? (
              <div className={styles.alertDone}>{alertStatus}</div>
            ) : (
              <>
                <input
                  className={styles.alertInput}
                  type="email"
                  placeholder="Ваш email"
                  required
                  value={alertEmail}
                  onChange={e => setAlertEmail(e.target.value)}
                  autoFocus
                />
                <button className={styles.alertSubmit} type="submit">→</button>
              </>
            )}
          </form>
        )}
      </div>
    </div>
  );
});
