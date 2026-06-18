import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './CookieBanner.module.css';

const STORAGE_KEY = 'mp_cookie_consent';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      // Небольшая задержка чтобы не мешать загрузке страницы
      const t = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  function accept() {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    setVisible(false);
  }

  function decline() {
    localStorage.setItem(STORAGE_KEY, 'declined');
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className={styles.banner} role="dialog" aria-label="Уведомление об использовании cookie">
      <div className={styles.text}>
        <span>
          Мы используем cookie для корректной работы сайта и аналитики.
          Подробнее в{' '}
          <Link to="/privacy" className={styles.link}>политике конфиденциальности</Link>.
        </span>
      </div>
      <div className={styles.actions}>
        <button className={styles.btnAccept} onClick={accept}>Принять</button>
        <button className={styles.btnDecline} onClick={decline}>Отклонить</button>
      </div>
    </div>
  );
}
