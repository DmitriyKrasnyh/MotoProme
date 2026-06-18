import { useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useApp } from '../context/AppContext.jsx';
import { fmt, pmt } from '../utils/format.js';
import Navbar from '../components/Navbar/Navbar.jsx';
import Footer from '../components/Footer/Footer.jsx';
import styles from './BrandPage.module.css';

const BRAND_INFO = {
  yamaha: { name: 'Yamaha', desc: 'Японский гигант с линейкой от суперспортов YZF-R до круизеров Star. Надёжность, технологии MotoGP и широкий выбор.' },
  kawasaki: { name: 'Kawasaki', desc: 'Создатели легендарного Ninja. Мощные спортбайки, агрессивный дизайн, передовая электроника.' },
  honda: { name: 'Honda', desc: 'Крупнейший производитель мотоциклов в мире. От экономичных скутеров до флагманского Gold Wing.' },
  ducati: { name: 'Ducati', desc: 'Итальянская страсть и технологии Формулы-1. Desmodromic двигатели, эксклюзивный дизайн.' },
  bmw: { name: 'BMW Motorrad', desc: 'Немецкое качество и инновации. Оппозитные двигатели, адаптивная подвеска, навигация.' },
  ktm: { name: 'KTM', desc: 'Австрийский бренд для тех, кто ищет адреналин. Лёгкие, мощные, заточены под трек и бездорожье.' },
  suzuki: { name: 'Suzuki', desc: 'Легендарные GSX-R и V-Strom. Баланс цены, мощности и надёжности.' },
  'harley-davidson': { name: 'Harley-Davidson', desc: 'Икона американского мотоциклостроения. Круизеры с характером и сообщество по всему миру.' },
  triumph: { name: 'Triumph', desc: 'Британская классика в современном исполнении. От ретро Bonneville до суперспорта Speed Triple.' },
};

export default function BrandPage() {
  const { brand: slug } = useParams();
  const { bikes, openApp } = useApp();
  const navigate = useNavigate();

  const info = BRAND_INFO[slug];
  const brandBikes = useMemo(() => {
    if (!info) return [];
    return bikes.filter(b => b.brand.toLowerCase() === info.name.toLowerCase() ||
      b.brand.toLowerCase().replace(/[\s-]/g, '') === slug.replace(/[\s-]/g, ''));
  }, [bikes, info, slug]);

  if (!info) {
    return (
      <>
        <Navbar />
        <div className={styles.notFound}>
          <h1>Бренд не найден</h1>
          <Link to="/" className="btn-primary">На главную</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{info.name} — купить мотоцикл в Москве | MOTO PRIME</title>
        <meta name="description" content={`Мотоциклы ${info.name} дешевле дилера на 15–30%. ${info.desc} Каталог, цены, тест-драйв.`} />
        <link rel="canonical" href={`https://motoprime.ru/brands/${slug}`} />
        <meta property="og:title" content={`${info.name} — MOTO PRIME`} />
        <meta property="og:description" content={`Мотоциклы ${info.name} дешевле рынка. Проверка VIN, полный пакет документов.`} />
      </Helmet>
      <Navbar />
      <main className={styles.page}>
        <div className={styles.breadcrumb}>
          <Link to="/" className={styles.backLink}>← Главная</Link>
          <span className={styles.sep}>/</span>
          <span>{info.name}</span>
        </div>

        <div className={styles.hero}>
          <h1 className={styles.title}>{info.name}</h1>
          <p className={styles.desc}>{info.desc}</p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statVal}>{brandBikes.length}</span>
              <span className={styles.statKey}>в каталоге</span>
            </div>
            {brandBikes.length > 0 && (
              <div className={styles.stat}>
                <span className={styles.statVal}>от {fmt(Math.min(...brandBikes.map(b => b.price)))} ₽</span>
                <span className={styles.statKey}>минимальная цена</span>
              </div>
            )}
          </div>
        </div>

        {brandBikes.length > 0 ? (
          <div className={styles.grid}>
            {brandBikes.map(b => {
              const monthly = fmt(Math.round(pmt(b.price * 0.8, 0.149 / 12, 36)));
              return (
                <div key={b.id} className={styles.card} onClick={() => navigate(`/bikes/${b.id}`)}>
                  <img src={b.img} alt={`${b.brand} ${b.name}`} loading="lazy" />
                  <div className={styles.cardBody}>
                    <span className={styles.cardName}>{b.name}</span>
                    <div className={styles.cardSpecs}>
                      <span>{b.cc} см³</span>
                      <span>{b.hp} л.с.</span>
                      <span>{b.year}</span>
                    </div>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardPrice}>{fmt(b.price)} ₽</span>
                      <span className={styles.cardSub}>от {monthly} ₽/мес</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className={styles.empty}>
            <p>Мотоциклов {info.name} сейчас нет в наличии.</p>
            <button className="btn-primary" onClick={() => openApp(null)}>
              Оставить заявку на подбор
            </button>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
