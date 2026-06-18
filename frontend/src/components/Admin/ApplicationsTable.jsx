import { useEffect, useState, useCallback } from 'react';
import { getApplications, updateAppStatus } from '../../api/admin.js';
import styles from './ApplicationsTable.module.css';

const STATUSES = {
  new:       { label: 'Новая',    cls: styles.statusNew },
  working:   { label: 'В работе', cls: styles.statusWorking },
  done:      { label: 'Закрыта',  cls: styles.statusDone },
  cancelled: { label: 'Отказ',    cls: styles.statusCancelled },
};

const TYPES = ['', 'Купить мотоцикл', 'Тест-драйв', 'Кредит', 'Трейд-ин', 'Консультация'];

function fmt(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' })
    + ' ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'только что';
  if (min < 60) return `${min} мин назад`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} ч назад`;
  const d = Math.floor(h / 24);
  return `${d} дн назад`;
}

export default function ApplicationsTable() {
  const [apps, setApps]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType]     = useState('');
  const [updating, setUpdating] = useState(null);
  const [expanded, setExpanded] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    const params = {};
    if (filterStatus) params.status = filterStatus;
    if (search) params.search = search;
    try { setApps(await getApplications(params)); } catch {}
    setLoading(false);
  }, [filterStatus, search]);

  useEffect(() => { load(); }, [load]);

  async function changeStatus(id, status) {
    setUpdating(id);
    try {
      const updated = await updateAppStatus(id, status);
      setApps(prev => prev.map(a => a.id === id ? updated : a));
    } catch {}
    setUpdating(null);
  }

  function nextStatus(current) {
    const flow = { new: 'working', working: 'done' };
    return flow[current] || null;
  }

  const filtered = filterType ? apps.filter(a => a.requestType === filterType) : apps;
  const counts = { new: 0, working: 0, done: 0, cancelled: 0 };
  apps.forEach(a => { if (counts[a.status] !== undefined) counts[a.status]++; });

  return (
    <div className={styles.wrap}>
      <div className={styles.statsRow}>
        {Object.entries(STATUSES).map(([k, v]) => (
          <button
            key={k}
            className={`${styles.statChip} ${filterStatus === k ? styles.statChipActive : ''}`}
            onClick={() => setFilterStatus(filterStatus === k ? '' : k)}
          >
            <span className={`${styles.dot} ${v.cls}`}></span>
            {v.label} <strong>{counts[k]}</strong>
          </button>
        ))}
      </div>

      <div className={styles.filters}>
        <input
          className={styles.search}
          placeholder="Поиск по имени или телефону…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select className={styles.select} value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="">Все типы</option>
          {TYPES.slice(1).map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {loading ? (
        <div className={styles.empty}>Загрузка…</div>
      ) : filtered.length === 0 ? (
        <div className={styles.empty}>Заявок нет</div>
      ) : (
        <div className={styles.cards}>
          {filtered.map(a => {
            const isOpen = expanded === a.id;
            const next = nextStatus(a.status);
            return (
              <div key={a.id} className={`${styles.appCard} ${isOpen ? styles.appCardOpen : ''}`}>
                <div className={styles.appRow} onClick={() => setExpanded(isOpen ? null : a.id)}>
                  <div className={styles.appLeft}>
                    <span className={`${styles.statusDot} ${STATUSES[a.status]?.cls ?? ''}`} />
                    <div>
                      <div className={styles.appName}>{a.name}</div>
                      <div className={styles.appSub}>{a.requestType} · {timeAgo(a.createdAt)}</div>
                    </div>
                  </div>
                  <div className={styles.appRight}>
                    <a href={`tel:${a.phone}`} className={styles.phone} onClick={e => e.stopPropagation()}>{a.phone}</a>
                    <span className={styles.chevron}>{isOpen ? '▲' : '▼'}</span>
                  </div>
                </div>

                {isOpen && (
                  <div className={styles.appDetail}>
                    <div className={styles.detailGrid}>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Дата</span>
                        <span>{fmt(a.createdAt)}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Мотоцикл</span>
                        <span>{a.bikeName || '—'}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Тип</span>
                        <span>{a.requestType}</span>
                      </div>
                      <div className={styles.detailItem}>
                        <span className={styles.detailLabel}>Статус</span>
                        <select
                          className={`${styles.statusSelect} ${STATUSES[a.status]?.cls ?? ''}`}
                          value={a.status}
                          onChange={e => changeStatus(a.id, e.target.value)}
                          disabled={updating === a.id}
                        >
                          {Object.entries(STATUSES).map(([k, v]) => (
                            <option key={k} value={k}>{v.label}</option>
                          ))}
                        </select>
                      </div>
                      {a.comment && (
                        <div className={`${styles.detailItem} ${styles.detailFull}`}>
                          <span className={styles.detailLabel}>Комментарий</span>
                          <span className={styles.detailComment}>{a.comment}</span>
                        </div>
                      )}
                    </div>

                    <div className={styles.quickActions}>
                      <a href={`tel:${a.phone}`} className={styles.qaBtn}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        Позвонить
                      </a>
                      <a href={`https://wa.me/${a.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className={styles.qaBtn}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                        WhatsApp
                      </a>
                      {next && (
                        <button className={styles.qaBtnAccent} onClick={() => changeStatus(a.id, next)} disabled={updating === a.id}>
                          {next === 'working' ? 'Взять в работу' : 'Закрыть заявку'}
                        </button>
                      )}
                      {a.status !== 'cancelled' && a.status !== 'done' && (
                        <button className={styles.qaBtnDanger} onClick={() => changeStatus(a.id, 'cancelled')} disabled={updating === a.id}>
                          Отказ
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
