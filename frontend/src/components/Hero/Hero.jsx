import { useApp } from '../../context/AppContext.jsx';
import styles from './Hero.module.css';

export default function Hero() {
  const { openApp } = useApp();

  return (
    <section className={styles.hero}>
      <div className={styles.bg}></div>
      <div className={styles.noise}></div>
      <div className={styles.grid}></div>
      <div className={styles.heroAccentLine}></div>

      {/* Left */}
      <div className={styles.left}>
        <div className={styles.tag}>
          <div className={styles.tagDot}></div>
          Дешевле рынка
        </div>

        <h1>МОТО<br />ЦИКЛЫ<br />БЕЗ <em>ПЕРЕПЛАТ</em></h1>

        <p>
          Находим мотоциклы на аукционах и у частных продавцов.
          Экономия <strong>15–30%</strong> vs дилерские цены —
          с полным комплектом документов.
        </p>

        <div className={styles.actions}>
          <button
            className="btn-primary"
            onClick={() => document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' })}
          >
            Смотреть каталог
          </button>
          <button className="btn-outline" onClick={() => openApp(null)}>
            Получить консультацию
          </button>
        </div>

        <div className={styles.trustRow}>
          <span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Проверка VIN
          </span>
          <span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Полный пакет документов
          </span>
          <span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Договор купли-продажи
          </span>
        </div>
      </div>

      {/* Right */}
      <div className={styles.right}>
        <img
          className={styles.heroImg}
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=900&fit=crop&auto=format&q=80"
          alt="Спортивный мотоцикл — MOTO PRIME, Москва"
          fetchpriority="high"
          decoding="async"
          width="1200"
          height="900"
        />
        <div className={styles.heroBadge} aria-hidden="true">
          <svg className={styles.badgeRing} width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <path id="hbc" d="M 70,70 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"/>
            </defs>
            <circle cx="70" cy="70" r="68" stroke="rgba(202,138,4,0.18)" strokeWidth="1"/>
            <circle cx="70" cy="70" r="36" stroke="rgba(202,138,4,0.12)" strokeWidth="0.75" strokeDasharray="3 3"/>
            <text fill="var(--accent)" fontFamily="Barlow Condensed, sans-serif" fontSize="9.5" fontWeight="700" letterSpacing="3">
              <textPath href="#hbc">PREMIUM • MOTO PRIME • ДЕШЕВЛЕ РЫНКА • </textPath>
            </text>
            <circle cx="70" cy="70" r="19" stroke="var(--accent)" strokeWidth="1.5"/>
            <circle cx="70" cy="70" r="12" stroke="var(--accent)" strokeWidth="0.5" opacity="0.35"/>
            <circle cx="70" cy="70" r="5.5" fill="var(--accent)"/>
            <line x1="70" y1="51" x2="70" y2="89" stroke="var(--accent)" strokeWidth="0.75" opacity="0.3"/>
            <line x1="51" y1="70" x2="89" y2="70" stroke="var(--accent)" strokeWidth="0.75" opacity="0.3"/>
          </svg>
        </div>
      </div>

      <div className={styles.scroll}>
        <div className={styles.scrollLine}></div>
        Прокрутите вниз
      </div>
    </section>
  );
}
