import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { fetchArticle, fetchArticles } from '../api/client.js';
import { articles as fallbackArticles } from '../data/articles.js';
import { useApp } from '../context/AppContext.jsx';
import Navbar from '../components/Navbar/Navbar.jsx';
import Footer from '../components/Footer/Footer.jsx';
import styles from './BlogPostPage.module.css';

function fmtDate(iso) {
  return new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
}

function renderBlock(block, i) {
  switch (block.type) {
    case 'h2': return <h2 key={i} className={styles.h2}>{block.text}</h2>;
    case 'p':  return <p key={i} className={styles.p}>{block.text}</p>;
    case 'ul': return (
      <ul key={i} className={styles.ul}>
        {block.items.map((item, j) => <li key={j}>{item}</li>)}
      </ul>
    );
    default: return null;
  }
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const { openApp } = useApp();
  const [article, setArticle] = useState(null);
  const [blocks, setBlocks] = useState([]);
  const [others, setOthers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchArticle(slug)
      .then(data => {
        setArticle(data);
        try { setBlocks(JSON.parse(data.content)); } catch { setBlocks([]); }
      })
      .catch(() => {
        const fb = fallbackArticles.find(a => a.slug === slug);
        if (fb) { setArticle(fb); setBlocks(fb.content); }
      })
      .finally(() => setLoading(false));

    fetchArticles()
      .then(list => setOthers(list.filter(a => a.slug !== slug).slice(0, 2)))
      .catch(() => setOthers(fallbackArticles.filter(a => a.slug !== slug).slice(0, 2)));
  }, [slug]);

  if (loading) {
    return <><Navbar /><div className={styles.notFound}>Загрузка…</div></>;
  }

  if (!article) {
    return (
      <>
        <Navbar />
        <div className={styles.notFound}>
          <h1>Статья не найдена</h1>
          <Link to="/blog" className="btn-primary">Все статьи</Link>
        </div>
      </>
    );
  }

  const dateStr = article.createdAt || article.date;

  return (
    <>
      <Helmet>
        <title>{article.title} — MOTO PRIME</title>
        <meta name="description" content={article.excerpt} />
        <link rel="canonical" href={`https://motoprime.ru/blog/${article.slug}`} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.excerpt} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          datePublished: dateStr,
          author: { '@type': 'Organization', name: 'MOTO PRIME' },
          publisher: { '@type': 'Organization', name: 'MOTO PRIME' },
        })}</script>
      </Helmet>
      <Navbar />
      <main className={styles.page}>
        <div className={styles.breadcrumb}>
          <Link to="/" className={styles.crumbLink}>Главная</Link>
          <span className={styles.sep}>/</span>
          <Link to="/blog" className={styles.crumbLink}>Блог</Link>
          <span className={styles.sep}>/</span>
          <span className={styles.crumbCurrent}>{article.title}</span>
        </div>

        <article className={styles.article}>
          <div className={styles.meta}>
            <span>{fmtDate(dateStr)}</span>
            <span>{article.readTime} мин чтения</span>
          </div>
          <h1 className={styles.title}>{article.title}</h1>
          <div className={styles.body}>
            {blocks.map(renderBlock)}
          </div>
        </article>

        <div className={styles.cta}>
          <p>Нужна помощь с выбором мотоцикла?</p>
          <button className="btn-primary" onClick={() => openApp(null)}>Получить консультацию</button>
        </div>

        {others.length > 0 && (
          <div className={styles.more}>
            <h3 className={styles.moreTitle}>Читайте также</h3>
            <div className={styles.moreGrid}>
              {others.map(a => (
                <Link key={a.slug} to={`/blog/${a.slug}`} className={styles.moreCard}>
                  <span className={styles.moreDate}>{fmtDate(a.createdAt || a.date)}</span>
                  <span className={styles.moreName}>{a.title}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
