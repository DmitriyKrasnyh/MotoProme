import { useApp } from '../../context/AppContext.jsx';
import styles from './HowItWorks.module.css';

const STEPS = [
  {
    num: '01',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    ),
    title: 'Находим ниже рынка',
    text: 'Мониторим аукционы, частные объявления и корпоративные продажи по всей стране. Берём только те мотоциклы, на которых реально сэкономить 15–30%.',
  },
  {
    num: '02',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Проверяем и оформляем',
    text: 'Проверяем VIN на ограничения и угон. Готовим полный пакет документов: ПТС/ЭПТС, договор купли-продажи, история по базам.',
  },
  {
    num: '03',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    title: 'Вы получаете выгоду',
    text: 'Мотоцикл с чистыми документами — на 15–30% дешевле, чем у официального дилера. Кредит, трейд-ин и тест-драйв — доступны.',
  },
];

const TRUST = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    ),
    label: 'Проверка VIN по всем базам',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    ),
    label: 'ПТС / ЭПТС в наличии',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    label: 'Договор купли-продажи',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    label: 'Юридически чистая сделка',
  },
];

export default function HowItWorks({ onTestDrive }) {
  const { openApp } = useApp();

  return (
    <section className={`section ${styles.section}`}>
      <div className="section-header">
        <div className="section-eyebrow">Как мы работаем</div>
        <h2 className="section-title">Почему у нас <span>дешевле</span></h2>
        <p className="section-sub">Мы не дилеры с огромными шоурумами. Мы находим мотоциклы там, где цена ниже — и передаём выгоду вам.</p>
      </div>

      <div className={styles.steps}>
        {STEPS.map((s, i) => (
          <div className={styles.step} key={i}>
            <div className={styles.stepNum}>{s.num}</div>
            <div className={styles.stepIcon}>{s.icon}</div>
            <h3 className={styles.stepTitle}>{s.title}</h3>
            <p className={styles.stepText}>{s.text}</p>
          </div>
        ))}
      </div>

      <div className={styles.trustBar}>
        {TRUST.map((t, i) => (
          <div className={styles.trustItem} key={i}>
            <span className={styles.trustIcon}>{t.icon}</span>
            <span>{t.label}</span>
          </div>
        ))}
      </div>

      <div className={styles.cta}>
        <div className={styles.ctaBtns}>
          <button className="btn-primary" onClick={() => openApp(null)}>
            Узнать стоимость мотоцикла
          </button>
          {onTestDrive && (
            <button className="btn-outline" onClick={onTestDrive}>
              Записаться на тест-драйв
            </button>
          )}
        </div>
        <p className={styles.ctaNote}>Ответим в течение 15 минут · Пн–Вс 9:00–21:00</p>
      </div>
    </section>
  );
}
