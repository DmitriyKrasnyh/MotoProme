import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { fetchArticles } from '../api/client.js';
import { articles as fallbackArticles } from '../data/articles.js';
import Navbar from '../components/Navbar/Navbar.jsx';
import Footer from '../components/Footer/Footer.jsx';
import styles from './BlogPage.module.css';

function fmtDate(iso) {
  return new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function BlogPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticles()
      .then(data => setArticles(data.length ? data : fallbackArticles))
      .catch(() => setArticles(fallbackArticles))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Helmet>
        <title>Блог о мотоциклах — MOTO PRIME</title>
        <meta name="description" content="Статьи о покупке мотоциклов, проверке VIN, экономии и выборе первого байка. Полезные гайды от MOTO PRIME." />
        <link rel="canonical" href="https://motoprime.ru/blog" />
      </Helmet>
      <Navbar />
      <main className={styles.page}>
        <div className={styles.header}>
          <div className="section-eyebrow">Блог</div>
          <h1 className={styles.title}>Полезные <span>статьи</span></h1>
          <p className={styles.sub}>Гайды по покупке, проверке и обслуживанию мотоциклов</p>
        </div>

        {loading ? (
          <div className={styles.empty}>Загрузка…</div>
        ) : (
          <div className={styles.grid}>
            {articles.map(a => (
              <Link key={a.slug} to={`/blog/${a.slug}`} className={styles.card}>
                <div className={styles.cardMeta}>
                  <span>{fmtDate(a.createdAt || a.date)}</span>
                  <span>{a.readTime} мин чтения</span>
                </div>
                <h2 className={styles.cardTitle}>{a.title}</h2>
                <p className={styles.cardExcerpt}>{a.excerpt}</p>
                <span className={styles.cardLink}>Читать →</span>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
