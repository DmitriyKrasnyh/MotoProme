import { useEffect, useState, useCallback } from 'react';
import { getAdminArticles, createArticle, updateArticle, deleteArticle } from '../../api/admin.js';
import styles from './ArticlesTable.module.css';

const EMPTY = { slug: '', title: '', excerpt: '', content: '[]', readTime: 5, published: false };

function BlockEditor({ blocks, onChange }) {
  function update(i, patch) {
    const next = blocks.map((b, j) => j === i ? { ...b, ...patch } : b);
    onChange(next);
  }
  function add(type) {
    const block = type === 'ul' ? { type: 'ul', items: [''] } : { type, text: '' };
    onChange([...blocks, block]);
  }
  function remove(i) { onChange(blocks.filter((_, j) => j !== i)); }
  function move(i, dir) {
    const next = [...blocks];
    const ni = i + dir;
    if (ni < 0 || ni >= next.length) return;
    [next[i], next[ni]] = [next[ni], next[i]];
    onChange(next);
  }

  return (
    <div className={styles.blocks}>
      {blocks.map((b, i) => (
        <div key={i} className={styles.block}>
          <div className={styles.blockHead}>
            <span className={styles.blockType}>{b.type}</span>
            <div className={styles.blockActions}>
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0}>↑</button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === blocks.length - 1}>↓</button>
              <button type="button" onClick={() => remove(i)} className={styles.blockDel}>×</button>
            </div>
          </div>
          {b.type === 'ul' ? (
            <div className={styles.listEditor}>
              {b.items.map((item, li) => (
                <div key={li} className={styles.listRow}>
                  <span className={styles.bullet}>•</span>
                  <input
                    className={styles.blockInput}
                    value={item}
                    onChange={e => {
                      const items = [...b.items];
                      items[li] = e.target.value;
                      update(i, { items });
                    }}
                    placeholder="Пункт списка"
                  />
                  <button type="button" className={styles.blockDel} onClick={() => {
                    update(i, { items: b.items.filter((_, j) => j !== li) });
                  }}>×</button>
                </div>
              ))}
              <button type="button" className={styles.addListItem} onClick={() => update(i, { items: [...b.items, ''] })}>
                + пункт
              </button>
            </div>
          ) : b.type === 'h2' ? (
            <input
              className={`${styles.blockInput} ${styles.blockH2}`}
              value={b.text}
              onChange={e => update(i, { text: e.target.value })}
              placeholder="Заголовок раздела"
            />
          ) : (
            <textarea
              className={styles.blockTextarea}
              value={b.text}
              onChange={e => update(i, { text: e.target.value })}
              placeholder="Текст абзаца..."
              rows={3}
            />
          )}
        </div>
      ))}
      <div className={styles.addBlock}>
        <button type="button" onClick={() => add('p')}>+ Абзац</button>
        <button type="button" onClick={() => add('h2')}>+ Заголовок</button>
        <button type="button" onClick={() => add('ul')}>+ Список</button>
      </div>
    </div>
  );
}

function slugify(text) {
  const ru = { а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya' };
  return text.toLowerCase().split('').map(c => ru[c] || c).join('')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export default function ArticlesTable() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(null);
  const [formMode, setFormMode] = useState('add');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [blocks, setBlocks] = useState([]);

  const load = useCallback(async () => {
    setLoading(true);
    try { setArticles(await getAdminArticles()); } catch {}
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  function openAdd() {
    setForm({ ...EMPTY });
    setBlocks([{ type: 'p', text: '' }]);
    setFormMode('add');
    setError('');
  }

  function openEdit(article) {
    setForm({ ...article });
    try { setBlocks(JSON.parse(article.content)); } catch { setBlocks([]); }
    setFormMode('edit');
    setError('');
  }

  function onField(key, val) { setForm(prev => ({ ...prev, [key]: val })); }

  function onTitleChange(val) {
    setForm(prev => ({
      ...prev,
      title: val,
      ...(formMode === 'add' && { slug: slugify(val) }),
    }));
  }

  async function saveForm(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    const data = { ...form, content: JSON.stringify(blocks) };
    try {
      if (formMode === 'add') {
        const a = await createArticle(data);
        setArticles(prev => [a, ...prev]);
      } else {
        const a = await updateArticle(form.id, data);
        setArticles(prev => prev.map(x => x.id === form.id ? a : x));
      }
      setForm(null);
    } catch (err) {
      setError(err.message);
    }
    setSaving(false);
  }

  async function handleDelete(id) {
    if (!confirm('Удалить статью?')) return;
    await deleteArticle(id);
    setArticles(prev => prev.filter(a => a.id !== id));
  }

  async function togglePublished(article) {
    const updated = await updateArticle(article.id, { ...article, published: !article.published });
    setArticles(prev => prev.map(a => a.id === article.id ? updated : a));
  }

  function fmtDate(iso) {
    return new Date(iso).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' });
  }

  if (form) {
    return (
      <div className={styles.wrap}>
        <div className={styles.editorHeader}>
          <h2>{formMode === 'add' ? 'Новая статья' : 'Редактирование'}</h2>
          <button className={styles.closeBtn} onClick={() => setForm(null)}>← Назад</button>
        </div>
        <form className={styles.editorForm} onSubmit={saveForm}>
          {error && <p className={styles.error}>{error}</p>}
          <div className={styles.editorRow}>
            <label className={styles.editorField}>
              <span>Заголовок *</span>
              <input className={styles.editorInput} value={form.title} onChange={e => onTitleChange(e.target.value)} required />
            </label>
            <label className={styles.editorField}>
              <span>URL-slug *</span>
              <input className={styles.editorInput} value={form.slug} onChange={e => onField('slug', e.target.value)} required />
            </label>
          </div>
          <label className={styles.editorField}>
            <span>Краткое описание</span>
            <textarea className={styles.editorTextarea} value={form.excerpt} onChange={e => onField('excerpt', e.target.value)} rows={2} />
          </label>
          <div className={styles.editorRow}>
            <label className={styles.editorField}>
              <span>Время чтения (мин)</span>
              <input className={styles.editorInput} type="number" min="1" value={form.readTime} onChange={e => onField('readTime', Number(e.target.value))} />
            </label>
            <label className={styles.editorCheck}>
              <input type="checkbox" checked={form.published} onChange={e => onField('published', e.target.checked)} />
              <span>Опубликовать</span>
            </label>
          </div>

          <div className={styles.contentLabel}>Содержание статьи</div>
          <BlockEditor blocks={blocks} onChange={setBlocks} />

          <div className={styles.editorActions}>
            <button type="submit" className={styles.saveBtn} disabled={saving}>
              {saving ? 'Сохранение...' : formMode === 'add' ? 'Создать статью' : 'Сохранить'}
            </button>
            <button type="button" className={styles.cancelBtn} onClick={() => setForm(null)}>Отмена</button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <span className={styles.count}>
          {articles.length} стат{articles.length === 1 ? 'ья' : articles.length < 5 ? 'ьи' : 'ей'}
        </span>
        <button className={styles.addBtn} onClick={openAdd}>+ Новая статья</button>
      </div>

      {loading ? (
        <div className={styles.empty}>Загрузка…</div>
      ) : articles.length === 0 ? (
        <div className={styles.empty}>
          <p>Статей пока нет</p>
          <button className={styles.addBtn} onClick={openAdd}>Создать первую</button>
        </div>
      ) : (
        <div className={styles.list}>
          {articles.map(a => (
            <div key={a.id} className={styles.card}>
              <div className={styles.cardMain}>
                <div className={styles.cardTitle}>{a.title}</div>
                <div className={styles.cardMeta}>
                  <span className={styles.cardSlug}>/{a.slug}</span>
                  <span>{fmtDate(a.createdAt)}</span>
                  <span>{a.readTime} мин</span>
                </div>
                {a.excerpt && <div className={styles.cardExcerpt}>{a.excerpt}</div>}
              </div>
              <div className={styles.cardActions}>
                <button className={a.published ? styles.btnPublished : styles.btnDraft} onClick={() => togglePublished(a)}>
                  {a.published ? 'Опубликовано' : 'Черновик'}
                </button>
                <button className={styles.editBtn} onClick={() => openEdit(a)}>Ред.</button>
                <button className={styles.delBtn} onClick={() => handleDelete(a.id)}>Удал.</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
