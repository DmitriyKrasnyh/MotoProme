import { useEffect, useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { fetchBike, fetchReviews } from '../api/client.js';
import { useApp } from '../context/AppContext.jsx';
import { fmt, pmt, catLabel, stars, stockInfo } from '../utils/format.js';
import Navbar from '../components/Navbar/Navbar.jsx';
import styles from './BikePage.module.css';

const BADGE_CLASS = {
  new: styles.badgeNew,
  hot: styles.badgeHot,
  sale: styles.badgeSale,
  popular: styles.badgePopular,
};

export default function BikePage() {
  const { id } = useParams();
  const { openApp, compareIds, toggleCompare, bikes: allBikes } = useApp();
  const navigate = useNavigate();

  const [bike, setBike] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [tab, setTab] = useState('specs');

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([fetchBike(Number(id)), fetchReviews(Number(id))])
      .then(([bikeData, reviewsData]) => {
        setBike(bikeData);
        setReviews(reviewsData);
        setActiveImg(0);
        try {
          const key = 'mp_recently_viewed';
          const prev = JSON.parse(localStorage.getItem(key) || '[]');
          const next = [bikeData.id, ...prev.filter(x => x !== bikeData.id)].slice(0, 6);
          localStorage.setItem(key, JSON.stringify(next));
        } catch { /* ignore */ }
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const related = useMemo(() => {
    if (!bike) return [];
    return allBikes
      .filter(b => b.id !== bike.id && (b.cat === bike.cat || Math.abs(b.price - bike.price) / bike.price < 0.3))
      .slice(0, 4);
  }, [allBikes, bike]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className={styles.statusWrap}>
          <div className={styles.skeleton} />
        </div>
      </>
    );
  }

  if (error || !bike) {
    return (
      <>
        <Navbar />
        <div className={styles.statusWrap}>
          <p className={styles.errorText}>{error || 'Мотоцикл не найден'}</p>
          <Link to="/" className={styles.backLink}>← Вернуться в каталог</Link>
        </div>
      </>
    );
  }

  const monthly = fmt(Math.round(pmt(bike.price * 0.8, 0.149 / 12, 36)));
  const stock = stockInfo(bike.stock);
  const inCompare = compareIds.includes(bike.id);

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  return (
    <>
      <Helmet>
        <title>{bike.brand} {bike.name} — MOTO PRIME</title>
        <link rel="canonical" href={`https://motoprime.ru/bikes/${bike.id}`} />
        <meta name="description" content={`Купить ${bike.brand} ${bike.name} ${bike.year} г. за ${fmt(bike.price)} ₽ — на 15–30% дешевле дилера. Проверка VIN, полный пакет документов.`} />
        <meta property="og:type" content="product" />
        <meta property="og:title" content={`${bike.brand} ${bike.name} — MOTO PRIME`} />
        <meta property="og:description" content={`${bike.brand} ${bike.name} ${bike.year} — ${fmt(bike.price)} ₽. Экономия 15–30% vs дилер.`} />
        <meta property="og:image" content={bike.gallery[0]} />
        <meta property="product:price:amount" content={String(bike.price)} />
        <meta property="product:price:currency" content="RUB" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: `${bike.brand} ${bike.name}`,
          image: bike.gallery,
          description: bike.desc || `${bike.brand} ${bike.name} ${bike.year} г. — ${bike.cc} см³, ${bike.hp} л.с.`,
          brand: { '@type': 'Brand', name: bike.brand },
          offers: {
            '@type': 'Offer',
            price: bike.price,
            priceCurrency: 'RUB',
            availability: bike.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            seller: { '@type': 'Organization', name: 'MOTO PRIME' }
          },
          ...(avgRating && {
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: avgRating,
              reviewCount: reviews.length
            }
          })
        })}</script>
      </Helmet>
      <Navbar />
      <main className={styles.page}>
        <div className={styles.breadcrumb}>
          <Link to="/" className={styles.backLink}>← Назад в каталог</Link>
        </div>

        <div className={styles.layout}>
          {/* Галерея */}
          <section className={styles.gallery}>
            <div className={styles.mainImgWrap}>
              <img
                className={styles.mainImg}
                src={bike.gallery[activeImg]}
                alt={`${bike.brand} ${bike.name}`}
              />
              {bike.stock <= 3 && bike.stock > 0 && (
                <div className={styles.urgency}>
                  {bike.stock === 1 ? 'Последний экземпляр!' : `Осталось ${bike.stock} шт.`}
                </div>
              )}
            </div>
            <div className={styles.thumbs}>
              {bike.gallery.map((url, i) => (
                <img
                  key={i}
                  src={url}
                  className={`${styles.thumb} ${i === activeImg ? styles.thumbActive : ''}`}
                  onClick={() => setActiveImg(i)}
                  loading="lazy"
                  alt={`${bike.brand} ${bike.name} — фото ${i + 1}`}
                />
              ))}
            </div>
          </section>

          {/* Правая панель */}
          <aside className={styles.sidebar}>
            <div className={styles.sidebarInner}>
              <div className={styles.meta}>
                <span className={styles.brand}>{bike.brand}</span>
                <div className={styles.badgeRow}>
                  {bike.badges.map((b, i) => (
                    <span key={i} className={`${styles.badge} ${BADGE_CLASS[b.type]}`}>{b.label}</span>
                  ))}
                </div>
              </div>

              <h1 className={styles.name}>{bike.name}</h1>

              {avgRating && (
                <div className={styles.ratingRow}>
                  <span className={styles.stars}>{stars(Math.round(avgRating))}</span>
                  <span className={styles.ratingVal}>{avgRating}</span>
                  <span className={styles.ratingCount}>({reviews.length} отзыв{reviews.length === 1 ? '' : 'а'})</span>
                </div>
              )}

              <div className={styles.priceBlock}>
                <div className={styles.price}>{fmt(bike.price)} ₽</div>
                <div className={styles.priceNote}>от {monthly} ₽/мес в кредит на 36 мес.</div>
              </div>

              <div className={`${styles.stockBadge} ${styles[stock.className.replace('-', '')]}`}>
                {stock.label}
              </div>

              <div className={styles.quickSpecs}>
                <div className={styles.qSpec}>
                  <span className={styles.qVal}>{bike.cc}</span>
                  <span className={styles.qKey}>см³</span>
                </div>
                <div className={styles.qSpec}>
                  <span className={styles.qVal}>{bike.hp}</span>
                  <span className={styles.qKey}>л.с.</span>
                </div>
                <div className={styles.qSpec}>
                  <span className={styles.qVal}>{bike.kg}</span>
                  <span className={styles.qKey}>кг</span>
                </div>
                <div className={styles.qSpec}>
                  <span className={styles.qVal}>{bike.year}</span>
                  <span className={styles.qKey}>год</span>
                </div>
              </div>
            </div>

            <div className={styles.actions}>
              <button className={styles.btnPrimary} onClick={() => openApp(bike.id)}>
                Оставить заявку
              </button>
              <button
                className={`${styles.btnOutline} ${inCompare ? styles.inCompare : ''}`}
                onClick={() => toggleCompare(bike.id)}
              >
                {inCompare ? 'В сравнении ✓' : 'Сравнить'}
              </button>
            </div>
          </aside>
        </div>

        {/* Нижний блок: характеристики + отзывы */}
        <section className={styles.tabs}>
          <div className={styles.tabBar}>
            <button
              className={`${styles.tab} ${tab === 'specs' ? styles.tabActive : ''}`}
              onClick={() => setTab('specs')}
            >
              Характеристики
            </button>
            <button
              className={`${styles.tab} ${tab === 'reviews' ? styles.tabActive : ''}`}
              onClick={() => setTab('reviews')}
            >
              Отзывы {reviews.length > 0 && `(${reviews.length})`}
            </button>
          </div>

          {tab === 'specs' && (
            <div className={styles.tabContent}>
              <div className={styles.specsGrid}>
                <div className={styles.specRow}><span className={styles.specKey}>Объём</span><span className={styles.specVal}>{bike.cc} см³</span></div>
                <div className={styles.specRow}><span className={styles.specKey}>Мощность</span><span className={styles.specVal}>{bike.hp} л.с.</span></div>
                <div className={styles.specRow}><span className={styles.specKey}>Масса</span><span className={styles.specVal}>{bike.kg} кг</span></div>
                <div className={styles.specRow}><span className={styles.specKey}>Год выпуска</span><span className={styles.specVal}>{bike.year}</span></div>
                <div className={styles.specRow}><span className={styles.specKey}>Макс. скорость</span><span className={styles.specVal}>{bike.topSpeed} км/ч</span></div>
                <div className={styles.specRow}><span className={styles.specKey}>Разгон 0–100</span><span className={styles.specVal}>{bike.accel} с</span></div>
                <div className={styles.specRow}><span className={styles.specKey}>Объём бака</span><span className={styles.specVal}>{bike.tank} л</span></div>
                <div className={styles.specRow}><span className={styles.specKey}>Категория</span><span className={styles.specVal}>{catLabel(bike.cat)}</span></div>
              </div>
              {bike.desc && <p className={styles.desc}>{bike.desc}</p>}
            </div>
          )}

          {tab === 'reviews' && (
            <div className={styles.tabContent}>
              {reviews.length ? (
                <div className={styles.reviewsList}>
                  {reviews.map((r, i) => (
                    <div key={i} className={styles.reviewItem}>
                      <div className={styles.reviewHeader}>
                        <span className={styles.reviewAuthor}>{r.name}</span>
                        <span className={styles.reviewStars}>{stars(r.rating)}</span>
                      </div>
                      <div className={styles.reviewMeta}>{r.av} · {r.date}</div>
                      <p className={styles.reviewText}>{r.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className={styles.noReviews}>Отзывов пока нет. Купите первым и поделитесь впечатлениями!</p>
              )}
            </div>
          )}
        </section>

        {related.length > 0 && (
          <section className={styles.related}>
            <h2 className={styles.relatedTitle}>Похожие мотоциклы</h2>
            <div className={styles.relatedGrid}>
              {related.map(b => (
                <div key={b.id} className={styles.relatedCard} onClick={() => navigate(`/bikes/${b.id}`)}>
                  <img src={b.img} alt={`${b.brand} ${b.name}`} loading="lazy" />
                  <div className={styles.relatedInfo}>
                    <span className={styles.relatedBrand}>{b.brand}</span>
                    <span className={styles.relatedName}>{b.name}</span>
                    <span className={styles.relatedPrice}>{fmt(b.price)} ₽</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
