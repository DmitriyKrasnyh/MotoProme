import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        padding: 48,
        background: 'var(--bg)',
        color: 'var(--text)',
      }}>
        <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 48, letterSpacing: 2 }}>
          Что-то пошло не так
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 400, textAlign: 'center' }}>
          Произошла ошибка при загрузке страницы. Попробуйте обновить.
        </p>
        <button
          className="btn-primary"
          onClick={() => window.location.reload()}
        >
          Обновить страницу
        </button>
      </div>
    );
  }
}
