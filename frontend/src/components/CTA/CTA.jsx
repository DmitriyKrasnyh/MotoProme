import { useApp } from '../../context/AppContext.jsx';
import styles from './CTA.module.css';

export default function CTA() {
  const { openApp } = useApp();

  return (
    <div className={styles.cta}>
      <h2>ГОТОВ К <span>ВЫГОДНОЙ ПОКУПКЕ?</span></h2>
      <p>Оставьте заявку — менеджер свяжется в течение 15 минут, подберёт мотоцикл под ваш бюджет и рассчитает реальную экономию vs дилер.</p>
      <div className={styles.actions}>
        <button className="btn-primary" onClick={() => openApp(null)}>Узнать стоимость</button>
        <button className="btn-outline" onClick={() => document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' })}>
          Смотреть каталог
        </button>
      </div>
    </div>
  );
}
