import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import MotoPrimeLogo from '../Logo/MotoPrimeLogo.jsx';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { href: '#catalog', label: 'Каталог' },
  { href: '#calculator', label: 'Кредит' },
  { href: '#brands', label: 'Бренды' },
  { href: '/blog', label: 'Блог', isRoute: true },
  { href: '#contacts', label: 'Контакты' },
];

export default function Navbar() {
  const { openApp } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const handleConsult = () => {
    closeMenu();
    openApp(null);
  };

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <a href="#" className={styles.logo} aria-label="MOTO PRIME — на главную">
          <MotoPrimeLogo size="xs" className={styles.logoMark} />
          <span className={styles.logoText}>MOTO<em>PRIME</em></span>
        </a>

        <ul className={styles.links}>
          {NAV_LINKS.map(({ href, label, isRoute }) => (
            <li key={href}>
              {isRoute ? <Link to={href}>{label}</Link> : <a href={href}>{label}</a>}
            </li>
          ))}
        </ul>

        <a className={styles.phone} href="tel:+74951234567">+7 (495) 123-45-67</a>
        <button className={styles.cta} onClick={() => openApp(null)}>
          Получить консультацию
        </button>

        <button
          className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Overlay */}
      <div
        className={`${styles.overlay} ${menuOpen ? styles.overlayVisible : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`} aria-label="Навигация">
        <ul className={styles.drawerLinks}>
          {NAV_LINKS.map(({ href, label, isRoute }) => (
            <li key={href}>
              {isRoute
                ? <Link to={href} onClick={closeMenu}>{label}</Link>
                : <a href={href} onClick={closeMenu}>{label}</a>
              }
            </li>
          ))}
        </ul>
        <button className={styles.drawerCta} onClick={handleConsult}>
          Получить консультацию
        </button>
      </aside>
    </>
  );
}
