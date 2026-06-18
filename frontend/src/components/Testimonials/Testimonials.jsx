import styles from './Testimonials.module.css';

const REVIEWS = [
  {
    name: 'Алексей К.',
    city: 'Москва',
    bike: 'Yamaha YZF-R1',
    rating: 5,
    text: 'Взял R1 на 280 000 рублей дешевле, чем предлагали в официальном шоуруме. VIN проверили, документы чистые. Сделка заняла 2 дня. Рекомендую без оговорок.',
    savings: '−280 000 ₽',
    avatar: 'А',
  },
  {
    name: 'Дмитрий В.',
    city: 'СПб',
    bike: 'Kawasaki Ninja ZX-10R',
    rating: 5,
    text: 'Долго сомневался — казалось слишком хорошо. Но менеджер объяснил откуда такая цена: японский аукцион + прямая доставка. Мотоцикл в идеале, документы все на месте.',
    savings: '−210 000 ₽',
    avatar: 'Д',
  },
  {
    name: 'Игорь М.',
    city: 'Краснодар',
    bike: 'BMW S1000RR',
    rating: 5,
    text: 'S1000RR за реальные деньги — думал, что невозможно. MOTO PRIME нашли вариант за 2 недели. Сэкономил 350 тысяч vs официальный дилер. Документы все, история чистая.',
    savings: '−350 000 ₽',
    avatar: 'И',
  },
];

function Stars({ rating }) {
  return (
    <span className={styles.stars} aria-label={`${rating} из 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < rating ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </span>
  );
}

export default function Testimonials() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="section-header">
        <div className="section-eyebrow">Отзывы покупателей</div>
        <h2 className="section-title">Реальные <span>истории</span></h2>
        <p className="section-sub">Не верьте нам на слово — почитайте тех, кто уже купил.</p>
      </div>

      <div className={styles.grid}>
        {REVIEWS.map((r, i) => (
          <article className={styles.card} key={i}>
            <div className={styles.cardTop}>
              <div className={styles.avatar}>{r.avatar}</div>
              <div>
                <div className={styles.name}>{r.name}</div>
                <div className={styles.city}>{r.city}</div>
              </div>
              <div className={styles.savingsBadge}>{r.savings}</div>
            </div>

            <Stars rating={r.rating} />

            <p className={styles.text}>"{r.text}"</p>

            <div className={styles.bike}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="18" cy="17" r="3"/><circle cx="6" cy="17" r="3"/>
                <path d="M6 17H3V11L6 7h9l3 4h2v6h-2"/>
                <path d="M9 7v-4"/><path d="M6 7h7"/>
              </svg>
              {r.bike}
            </div>
          </article>
        ))}
      </div>

      <div className={styles.aggregate}>
        <span className={styles.aggRating}>4.9</span>
        <div className={styles.aggStars}><Stars rating={5} /></div>
        <span className={styles.aggLabel}>средняя оценка · 47 отзывов</span>
      </div>
    </section>
  );
}
