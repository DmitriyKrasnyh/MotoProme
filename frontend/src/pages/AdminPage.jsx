import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth, adminLogout } from '../hooks/useAdmin.js';
import ApplicationsTable from '../components/Admin/ApplicationsTable.jsx';
import BikesTable from '../components/Admin/BikesTable.jsx';
import ReviewsTable from '../components/Admin/ReviewsTable.jsx';
import ArticlesTable from '../components/Admin/ArticlesTable.jsx';
import MotoPrimeLogo from '../components/Logo/MotoPrimeLogo.jsx';
import styles from './AdminPage.module.css';

function IconApps() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
    </svg>
  );
}
function IconBikes() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="18" cy="17" r="3"/><circle cx="6" cy="17" r="3"/>
      <path d="M6 17H3V11L6 7h9l3 4h2v6h-2"/>
    </svg>
  );
}
function IconReviews() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  );
}
function IconArticles() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
  );
}
function IconLogout() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  );
}

const TABS = [
  { key: 'apps',    label: 'Заявки',    icon: <IconApps /> },
  { key: 'bikes',   label: 'Мотоциклы', icon: <IconBikes /> },
  { key: 'reviews',  label: 'Отзывы',    icon: <IconReviews /> },
  { key: 'articles', label: 'Блог',      icon: <IconArticles /> },
];

const TAB_LABELS = { apps: 'Заявки', bikes: 'Мотоциклы', reviews: 'Отзывы', articles: 'Блог' };

export default function AdminPage() {
  useAdminAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('apps');

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <MotoPrimeLogo size="xs" />
          <span>MOTO<em>PRIME</em></span>
        </div>

        <div className={styles.sidebarSection}>
          <div className={styles.sidebarLabel}>Управление</div>
        </div>

        <nav className={styles.nav}>
          {TABS.map(t => (
            <button
              key={t.key}
              className={`${styles.navItem} ${tab === t.key ? styles.navItemActive : ''}`}
              onClick={() => setTab(t.key)}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </nav>

        <div className={styles.sidebarBottom}>
          <button className={styles.logout} onClick={() => adminLogout(navigate)}>
            <IconLogout />
            Выйти из панели
          </button>
        </div>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.pageTitle}>{TAB_LABELS[tab]}</h1>
          <div className={styles.headerRight}>
            <span className={styles.statusDot}></span>
            <span className={styles.statusText}>MOTO PRIME Admin</span>
          </div>
        </header>

        <div className={styles.content}>
          {tab === 'apps'    && <ApplicationsTable />}
          {tab === 'bikes'   && <BikesTable />}
          {tab === 'reviews'  && <ReviewsTable />}
          {tab === 'articles' && <ArticlesTable />}
        </div>
      </main>
    </div>
  );
}
