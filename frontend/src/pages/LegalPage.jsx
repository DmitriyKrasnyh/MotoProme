import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar.jsx';
import styles from './LegalPage.module.css';

export default function LegalPage({ title, updated, children }) {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <div className={styles.breadcrumb}>
          <Link to="/" className={styles.back}>← На главную</Link>
        </div>
        <h1 className={styles.title}>{title}</h1>
        {updated && <p className={styles.updated}>Последнее обновление: {updated}</p>}
        <div className={styles.content}>{children}</div>
      </main>
    </>
  );
}
