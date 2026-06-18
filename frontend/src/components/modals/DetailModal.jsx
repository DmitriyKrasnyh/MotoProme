import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { fmt, pmt, catLabel, stars } from '../../utils/format.js';
import useFocusTrap from '../../hooks/useFocusTrap.js';
import styles from './DetailModal.module.css';

const BADGE_CLASS = {
  new: styles.badgeNew,
  hot: styles.badgeHot,
  sale: styles.badgeSale,
  popular: styles.badgePopular
};

export default function DetailModal() {
  const { bikes, reviews, detailBikeId, closeDetail, openApp } = useApp();
  const bike = bikes.find(b => b.id === detailBikeId);
  const [activeImg, setActiveImg] = useState(0);
  const [tab, setTab] = useState('specs');

  useEffect(() => {
    if (bike) {
      setActiveImg(0);
      setTab('specs');
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [bike]);

  const trapRef = useFocusTrap(!!bike);

  if (!bike) return null;

  const monthly = fmt(Math.round(pmt(bike.price * 0.8, 0.149 / 12, 36)));
  const bikeReviews = reviews.filter(r => r.bikeId === bike.id);

  let urgency = null;
  if (bike.stock === 1) urgency = 'Последний экземпляр!';
  else if (bike.stock > 1 && bike.stock <= 3) urgency = `Осталось ${bike.stock} шт.`;

  return (
    <div ref={trapRef} className="modal-overlay open" role="dialog" aria-modal="true" aria-label="Быстрый просмотр" onClick={e => e.target.classList.contains('modal-overlay') && closeDetail()}>
      <div className={`modal-box ${styles.box}`}>
        <div className={styles.gallery}>
          <img className={styles.mainImg} src={bike.gallery[activeImg]} alt={bike.name} />
          {urgency && <div className={`${styles.urgency} ${styles.urgencyRed}`}>{urgency}</div>}
          <div className={styles.thumbs}>
            {bike.gallery.map((url, i) => (
              <img
                key={i}
                src={url}
                className={`${styles.thumb} ${i === activeImg ? styles.active : ''}`}
                onClick={() => setActiveImg(i)}
                loading="lazy"
                alt={`${bike.brand} ${bike.name} — фото ${i + 1}`}
              />
            ))}
          </div>
        </div>
        <div className={styles.header}>
          <div className={styles.brandRow}>
            <span className={styles.brand}>{bike.brand}</span>
            <span>
              {bike.badges.map((b, i) => (
                <span key={i} className={`${styles.badge} ${BADGE_CLASS[b.type]}`}>{b.label}</span>
              ))}
            </span>
          </div>
          <div className={styles.name}>{bike.name}</div>
          <div className={styles.priceRow}>
            <div className={styles.price}>{fmt(bike.price)} ₽</div>
            <div className={styles.priceMonthly}>от {monthly} ₽/мес в кредит</div>
          </div>
        </div>
        <div className={styles.tabs}>
          <div className={`${styles.tab} ${tab === 'specs' ? styles.active : ''}`} onClick={() => setTab('specs')}>Характеристики</div>
          <div className={`${styles.tab} ${tab === 'reviews' ? styles.active : ''}`} onClick={() => setTab('reviews')}>Отзывы</div>
        </div>
        {tab === 'specs' && (
          <div className={styles.tabContent}>
            <div className={styles.specsGrid}>
              <div className={styles.specRow}><span className={styles.specKey}>Объём</span><span className={styles.specVal}>{bike.cc} см³</span></div>
              <div className={styles.specRow}><span className={styles.specKey}>Мощность</span><span className={styles.specVal}>{bike.hp} л.с.</span></div>
              <div className={styles.specRow}><span className={styles.specKey}>Масса</span><span className={styles.specVal}>{bike.kg} кг</span></div>
              <div className={styles.specRow}><span className={styles.specKey}>Год</span><span className={styles.specVal}>{bike.year}</span></div>
              <div className={styles.specRow}><span className={styles.specKey}>Макс. скорость</span><span className={styles.specVal}>{bike.topSpeed} км/ч</span></div>
              <div className={styles.specRow}><span className={styles.specKey}>Разгон 0–100</span><span className={styles.specVal}>{bike.accel} с</span></div>
              <div className={styles.specRow}><span className={styles.specKey}>Бак</span><span className={styles.specVal}>{bike.tank} л</span></div>
              <div className={styles.specRow}><span className={styles.specKey}>Категория</span><span className={styles.specVal}>{catLabel(bike.cat)}</span></div>
            </div>
            <div className={styles.desc}>{bike.desc}</div>
          </div>
        )}
        {tab === 'reviews' && (
          <div className={styles.tabContent}>
            {bikeReviews.length ? (
              <div className={styles.reviewsList}>
                {bikeReviews.map((r, i) => (
                  <div className={styles.reviewItem} key={i}>
                    <div className={styles.reviewHeader}>
                      <span className={styles.reviewAuthor}>{r.name}</span>
                      <span className={styles.reviewStars}>{stars(r.rating)}</span>
                    </div>
                    <div className={styles.reviewMeta}>{r.av} • {r.date}</div>
                    <div className={styles.reviewText}>{r.text}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className={styles.noReviews}>Отзывов пока нет</p>
            )}
          </div>
        )}
        <div className={styles.footer}>
          <button className="btn-primary" onClick={() => openApp(bike.id)}>Оставить заявку</button>
          <button className="btn-outline" onClick={closeDetail}>Закрыть</button>
        </div>
      </div>
    </div>
  );
}
