import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar/Navbar.jsx';

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>404 — Страница не найдена | MOTO PRIME</title>
      </Helmet>
      <Navbar />
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        padding: '120px 24px 48px',
        textAlign: 'center',
      }}>
        <div style={{
          fontFamily: 'Bebas Neue, sans-serif',
          fontSize: 'clamp(100px, 20vw, 200px)',
          lineHeight: 1,
          color: 'var(--accent)',
          opacity: 0.2,
          letterSpacing: 8,
        }}>
          404
        </div>
        <h1 style={{
          fontFamily: 'Bebas Neue, sans-serif',
          fontSize: 'clamp(28px, 4vw, 42px)',
          letterSpacing: 2,
          marginTop: -20,
        }}>
          Страница не найдена
        </h1>
        <p style={{
          color: 'var(--text-secondary)',
          maxWidth: 400,
          fontSize: 15,
          lineHeight: 1.7,
        }}>
          Возможно, она была удалена или вы ввели неверный адрес.
        </p>
        <Link to="/" className="btn-primary" style={{ marginTop: 8 }}>
          На главную
        </Link>
      </div>
    </>
  );
}
