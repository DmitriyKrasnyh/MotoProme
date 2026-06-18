import { useEffect, useState, useCallback } from 'react';
import { getAdminBikes, updateStock, deleteBike, createBike, updateBike } from '../../api/admin.js';
import ImageUpload from './ImageUpload.jsx';
import styles from './BikesTable.module.css';

const CATS = [
  { value: 'sport',         label: 'Спорт',        emoji: '🏎' },
  { value: 'naked',         label: 'Naked',        emoji: '💪' },
  { value: 'cruiser',       label: 'Круизер',      emoji: '🛣' },
  { value: 'adventure',     label: 'Эндуро-турер', emoji: '🏔' },
  { value: 'enduro',        label: 'Эндуро',       emoji: '🌲' },
  { value: 'scooter',       label: 'Скутер',       emoji: '🛵' },
];

const BADGE_OPTIONS = [
  { type: 'new',     label: 'Новинка' },
  { type: 'hot',     label: 'ТОП' },
  { type: 'sale',    label: 'Скидка' },
  { type: 'popular', label: 'Популярный' },
];

const EMPTY_FORM = {
  brand: '', name: '', cat: 'naked', price: '', cc: '', hp: '', kg: '',
  year: new Date().getFullYear(), topSpeed: '', accel: '', tank: '',
  pop: 0, stock: 1, img: '', desc: '',
};

function parseGallery(val) {
  try { const a = JSON.parse(val); return Array.isArray(a) ? a : []; } catch { return []; }
}
function parseBadges(val) {
  try { const a = JSON.parse(val); return Array.isArray(a) ? a : []; } catch { return []; }
}

export default function BikesTable() {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(null);
  const [formMode, setFormMode] = useState('add');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [gallery, setGallery] = useState([]);
  const [badges, setBadges] = useState([]);
  const [galleryInput, setGalleryInput] = useState('');
  const [stockEditing, setStockEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [step, setStep] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    try { setBikes(await getAdminBikes()); } catch {}
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  function openAdd() {
    setForm({ ...EMPTY_FORM });
    setGallery([]);
    setBadges([]);
    setFormMode('add');
    setFormError('');
    setStep(0);
  }

  function openEdit(bike) {
    setForm({ ...bike });
    setGallery(parseGallery(bike.gallery));
    setBadges(parseBadges(bike.badges));
    setFormMode('edit');
    setFormError('');
    setStep(0);
  }

  function closeForm() { setForm(null); setFormError(''); }
  function onField(key, val) { setForm(prev => ({ ...prev, [key]: val })); }

  function toggleBadge(type, label) {
    setBadges(prev => {
      if (prev.find(b => b.type === type)) return prev.filter(b => b.type !== type);
      return [...prev, { type, label }];
    });
  }

  function addGalleryUrl() {
    const url = galleryInput.trim();
    if (url && !gallery.includes(url)) setGallery(prev => [...prev, url]);
    setGalleryInput('');
  }

  async function saveForm(e) {
    e.preventDefault();
    setSaving(true);
    setFormError('');
    const data = {
      ...form,
      gallery: JSON.stringify(gallery),
      badges: JSON.stringify(badges),
    };
    try {
      if (formMode === 'add') {
        const bike = await createBike(data);
        setBikes(prev => [...prev, bike]);
      } else {
        const bike = await updateBike(form.id, data);
        setBikes(prev => prev.map(b => b.id === form.id ? bike : b));
      }
      closeForm();
    } catch (err) { setFormError(err.message); }
    setSaving(false);
  }

  async function commitStock(id, val) {
    const stock = Number(val);
    if (isNaN(stock) || stock < 0) return;
    try {
      const bike = await updateStock(id, stock);
      setBikes(prev => prev.map(b => b.id === id ? bike : b));
    } catch {}
    setStockEditing(null);
  }

  async function doDelete(id) {
    try { await deleteBike(id); setBikes(prev => prev.filter(b => b.id !== id)); } catch {}
    setConfirmDelete(null);
  }

  function formatPrice(n) { return Number(n).toLocaleString('ru-RU') + ' ₽'; }

  const STEPS = [
    { label: 'Основное', icon: '🏍' },
    { label: 'Характеристики', icon: '⚙' },
    { label: 'Фото', icon: '📸' },
    { label: 'Детали', icon: '✨' },
  ];

  if (form) {
    return (
      <div className={styles.wrap}>
        <div className={styles.editorHeader}>
          <h2>{formMode === 'add' ? 'Новый мотоцикл' : `${form.brand} ${form.name}`}</h2>
          <button className={styles.backBtn} onClick={closeForm}>← Назад к списку</button>
        </div>

        <div className={styles.stepper}>
          {STEPS.map((s, i) => (
            <button key={i} className={`${styles.stepBtn} ${step === i ? styles.stepActive : ''} ${i < step ? styles.stepDone : ''}`} onClick={() => setStep(i)}>
              <span className={styles.stepIcon}>{i < step ? '✓' : s.icon}</span>
              <span className={styles.stepLabel}>{s.label}</span>
            </button>
          ))}
        </div>

        {formError && <p className={styles.formError}>{formError}</p>}

        <form className={styles.editor} onSubmit={saveForm}>
          {step === 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Основная информация</h3>
              <div className={styles.row}>
                <label className={styles.field}>
                  <span className={styles.label}>Бренд</span>
                  <input className={styles.input} placeholder="Yamaha" value={form.brand} onChange={e => onField('brand', e.target.value)} required />
                </label>
                <label className={styles.field}>
                  <span className={styles.label}>Модель</span>
                  <input className={styles.input} placeholder="YZF-R1" value={form.name} onChange={e => onField('name', e.target.value)} required />
                </label>
              </div>
              <div className={styles.row}>
                <label className={styles.field}>
                  <span className={styles.label}>Год выпуска</span>
                  <input className={styles.input} type="number" min="2000" max={new Date().getFullYear() + 1} value={form.year} onChange={e => onField('year', Number(e.target.value))} />
                </label>
                <div className={styles.field}>
                  <span className={styles.label}>Категория</span>
                  <div className={styles.catGrid}>
                    {CATS.map(c => (
                      <button key={c.value} type="button" className={`${styles.catBtn} ${form.cat === c.value ? styles.catActive : ''}`} onClick={() => onField('cat', c.value)}>
                        <span>{c.emoji}</span> {c.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className={styles.row}>
                <label className={styles.field}>
                  <span className={styles.label}>Цена (₽)</span>
                  <input className={styles.input} type="number" placeholder="1 500 000" value={form.price} onChange={e => onField('price', e.target.value)} required />
                  {form.price > 0 && <span className={styles.inputHint}>{formatPrice(form.price)}</span>}
                </label>
                <label className={styles.field}>
                  <span className={styles.label}>Количество на складе</span>
                  <div className={styles.stockControl}>
                    <button type="button" className={styles.stockMinus} onClick={() => onField('stock', Math.max(0, Number(form.stock) - 1))}>−</button>
                    <input className={styles.stockNum} type="number" min="0" value={form.stock} onChange={e => onField('stock', e.target.value)} />
                    <button type="button" className={styles.stockPlus} onClick={() => onField('stock', Number(form.stock) + 1)}>+</button>
                  </div>
                </label>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Технические характеристики</h3>
              <div className={styles.specGrid}>
                <label className={styles.specItem}>
                  <span className={styles.specIcon}>🔧</span>
                  <span className={styles.specName}>Объём</span>
                  <div className={styles.specInputWrap}>
                    <input className={styles.specInput} type="number" placeholder="998" value={form.cc} onChange={e => onField('cc', e.target.value)} />
                    <span className={styles.specUnit}>см³</span>
                  </div>
                </label>
                <label className={styles.specItem}>
                  <span className={styles.specIcon}>⚡</span>
                  <span className={styles.specName}>Мощность</span>
                  <div className={styles.specInputWrap}>
                    <input className={styles.specInput} type="number" placeholder="200" value={form.hp} onChange={e => onField('hp', e.target.value)} />
                    <span className={styles.specUnit}>л.с.</span>
                  </div>
                </label>
                <label className={styles.specItem}>
                  <span className={styles.specIcon}>⚖</span>
                  <span className={styles.specName}>Масса</span>
                  <div className={styles.specInputWrap}>
                    <input className={styles.specInput} type="number" placeholder="201" value={form.kg} onChange={e => onField('kg', e.target.value)} />
                    <span className={styles.specUnit}>кг</span>
                  </div>
                </label>
                <label className={styles.specItem}>
                  <span className={styles.specIcon}>🏁</span>
                  <span className={styles.specName}>Макс. скорость</span>
                  <div className={styles.specInputWrap}>
                    <input className={styles.specInput} type="number" placeholder="299" value={form.topSpeed} onChange={e => onField('topSpeed', e.target.value)} />
                    <span className={styles.specUnit}>км/ч</span>
                  </div>
                </label>
                <label className={styles.specItem}>
                  <span className={styles.specIcon}>🚀</span>
                  <span className={styles.specName}>Разгон 0–100</span>
                  <div className={styles.specInputWrap}>
                    <input className={styles.specInput} type="number" step="0.1" placeholder="3.1" value={form.accel} onChange={e => onField('accel', e.target.value)} />
                    <span className={styles.specUnit}>сек</span>
                  </div>
                </label>
                <label className={styles.specItem}>
                  <span className={styles.specIcon}>⛽</span>
                  <span className={styles.specName}>Объём бака</span>
                  <div className={styles.specInputWrap}>
                    <input className={styles.specInput} type="number" step="0.1" placeholder="17" value={form.tank} onChange={e => onField('tank', e.target.value)} />
                    <span className={styles.specUnit}>л</span>
                  </div>
                </label>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Фотографии</h3>
              <label className={styles.field}>
                <span className={styles.label}>Главное фото (URL)</span>
                <input className={styles.input} placeholder="https://..." value={form.img} onChange={e => onField('img', e.target.value)} />
              </label>
              {form.img && (
                <div className={styles.preview}>
                  <img src={form.img} alt="Превью" onError={e => e.target.style.display = 'none'} />
                </div>
              )}

              <div className={styles.gallerySection}>
                <span className={styles.label}>Галерея ({gallery.length} фото)</span>
                <div className={styles.galleryGrid}>
                  {gallery.map((url, i) => (
                    <div key={i} className={styles.galleryItem}>
                      <img src={url} alt={`Фото ${i + 1}`} onError={e => e.target.style.opacity = '0.3'} />
                      <button type="button" className={styles.galleryRemove} onClick={() => setGallery(prev => prev.filter((_, j) => j !== i))}>×</button>
                    </div>
                  ))}
                </div>
                <div className={styles.galleryAdd}>
                  <input className={styles.input} placeholder="Вставьте URL фото..." value={galleryInput} onChange={e => setGalleryInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addGalleryUrl())} />
                  <button type="button" className={styles.galleryAddBtn} onClick={addGalleryUrl}>Добавить</button>
                </div>
                <ImageUpload onUploaded={urls => setGallery(prev => [...prev, ...urls])} />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Описание и метки</h3>
              <label className={styles.field}>
                <span className={styles.label}>Описание мотоцикла</span>
                <textarea className={`${styles.input} ${styles.textarea}`} placeholder="Расскажите о мотоцикле — чем он особенный, для кого подойдёт..." value={form.desc} onChange={e => onField('desc', e.target.value)} rows={5} />
                <span className={styles.inputHint}>{(form.desc || '').length} / 2000 символов</span>
              </label>

              <div className={styles.field}>
                <span className={styles.label}>Метки на карточке</span>
                <div className={styles.badgeGrid}>
                  {BADGE_OPTIONS.map(b => {
                    const active = badges.some(x => x.type === b.type);
                    return (
                      <button key={b.type} type="button" className={`${styles.badgeBtn} ${active ? styles.badgeActive : ''}`} onClick={() => toggleBadge(b.type, b.label)}>
                        {active ? '✓ ' : ''}{b.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          <div className={styles.editorFooter}>
            {step > 0 && <button type="button" className={styles.prevBtn} onClick={() => setStep(s => s - 1)}>← Назад</button>}
            {step < 3 ? (
              <button type="button" className={styles.nextBtn} onClick={() => setStep(s => s + 1)}>Далее →</button>
            ) : (
              <button type="submit" className={styles.saveBtn} disabled={saving}>
                {saving ? 'Сохранение…' : formMode === 'add' ? 'Создать мотоцикл' : 'Сохранить изменения'}
              </button>
            )}
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <span className={styles.count}>{bikes.length} мотоциклов</span>
        <button className={styles.addBtn} onClick={openAdd}>+ Добавить</button>
      </div>

      {loading ? (
        <div className={styles.empty}>Загрузка…</div>
      ) : bikes.length === 0 ? (
        <div className={styles.empty}>Мотоциклов нет</div>
      ) : (
        <div className={styles.bikeCards}>
          {bikes.map(b => (
            <div key={b.id} className={styles.bikeCard}>
              <img className={styles.cardImg} src={b.img} alt={`${b.brand} ${b.name}`} />
              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <div>
                    <div className={styles.cardName}>{b.brand} {b.name}</div>
                    <div className={styles.cardSpec}>{b.cc} см³ · {b.hp} л.с. · {b.year}</div>
                  </div>
                  <div className={styles.cardPrice}>{formatPrice(b.price)}</div>
                </div>
                <div className={styles.cardBottom}>
                  <div className={styles.cardStock}>
                    {stockEditing === b.id ? (
                      <input className={styles.stockInput} type="number" defaultValue={b.stock} autoFocus min={0}
                        onBlur={e => commitStock(b.id, e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') commitStock(b.id, e.target.value); if (e.key === 'Escape') setStockEditing(null); }}
                      />
                    ) : (
                      <button className={styles.stockBtn} onClick={() => setStockEditing(b.id)}>
                        {b.stock > 0 ? `${b.stock} шт.` : 'Нет в наличии'}
                      </button>
                    )}
                  </div>
                  <div className={styles.cardActions}>
                    <button className={styles.editBtn} onClick={() => openEdit(b)}>Редактировать</button>
                    <button className={styles.delBtn} onClick={() => setConfirmDelete(b.id)}>Удалить</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {confirmDelete && (
        <div className={styles.overlay} onClick={() => setConfirmDelete(null)}>
          <div className={styles.confirmBox} onClick={e => e.stopPropagation()}>
            <p>Удалить мотоцикл #{confirmDelete}?</p>
            <div className={styles.confirmBtns}>
              <button className={styles.delBtnFull} onClick={() => doDelete(confirmDelete)}>Удалить</button>
              <button className={styles.cancelBtn} onClick={() => setConfirmDelete(null)}>Отмена</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
