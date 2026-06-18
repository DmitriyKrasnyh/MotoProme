import { useEffect, useState, useCallback } from 'react';
import { getAdminReviews, updateReview, deleteReview } from '../../api/admin.js';
import styles from './ReviewsTable.module.css';

export default function ReviewsTable() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setReviews(await getAdminReviews());
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function handleToggle(id, approved) {
    await updateReview(id, approved);
    setReviews(rs => rs.map(r => r.id === id ? { ...r, approved } : r));
  }

  async function handleDelete(id) {
    if (!confirm('Удалить отзыв навсегда?')) return;
    await deleteReview(id);
    setReviews(rs => rs.filter(r => r.id !== id));
  }

  const filtered = reviews.filter(r => {
    if (filter === 'approved' && !r.approved) return false;
    if (filter === 'hidden' && r.approved) return false;
    if (search) {
      const q = search.toLowerCase();
      const bikeName = r.bike ? `${r.bike.brand} ${r.bike.name}` : '';
      if (!r.name.toLowerCase().includes(q) && !r.text.toLowerCase().includes(q) && !bikeName.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const approvedCount = reviews.filter(r => r.approved).length;
  const hiddenCount = reviews.length - approvedCount;

  if (loading) return <div className={styles.empty}>Загрузка…</div>;

  return (
    <div className={styles.wrap}>
      <div className={styles.statsRow}>
        <button className={`${styles.statChip} ${filter === 'all' ? styles.statChipActive : ''}`} onClick={() => setFilter('all')}>
          Все <strong>{reviews.length}</strong>
        </button>
        <button className={`${styles.statChip} ${filter === 'approved' ? styles.statChipActive : ''}`} onClick={() => setFilter('approved')}>
          <span className={`${styles.dot} ${styles.dotApproved}`} /> Одобрены <strong>{approvedCount}</strong>
        </button>
        <button className={`${styles.statChip} ${filter === 'hidden' ? styles.statChipActive : ''}`} onClick={() => setFilter('hidden')}>
          <span className={`${styles.dot} ${styles.dotHidden}`} /> Скрыты <strong>{hiddenCount}</strong>
        </button>
      </div>

      <div className={styles.filters}>
        <input
          className={styles.search}
          placeholder="Поиск по автору, тексту или мотоциклу…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>Нет отзывов</div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th>
                <th>Автор</th>
                <th>Мотоцикл</th>
                <th>Рейтинг</th>
                <th>Текст</th>
                <th>Статус</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td className={styles.tdId}>{r.id}</td>
                  <td>{r.name}</td>
                  <td className={styles.tdBike}>{r.bike ? `${r.bike.brand} ${r.bike.name}` : '—'}</td>
                  <td className={styles.tdRating}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</td>
                  <td className={styles.tdText} title={r.text}>{r.text}</td>
                  <td>
                    <span className={r.approved ? styles.badgeApproved : styles.badgeHidden}>
                      {r.approved ? 'Одобрен' : 'Скрыт'}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      {r.approved ? (
                        <button className={styles.btnHide} onClick={() => handleToggle(r.id, false)}>Скрыть</button>
                      ) : (
                        <button className={styles.btnApprove} onClick={() => handleToggle(r.id, true)}>Одобрить</button>
                      )}
                      <button className={styles.btnDelete} onClick={() => handleDelete(r.id)}>Удалить</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
