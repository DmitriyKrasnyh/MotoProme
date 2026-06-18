import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import { submitApplication } from '../../api/client.js';
import useFocusTrap from '../../hooks/useFocusTrap.js';
import styles from './TestDriveModal.module.css';

function formatPhone(val) {
  const digits = val.replace(/\D/g, '').slice(0, 11);
  if (!digits) return '';
  const local = (digits[0] === '7' || digits[0] === '8') ? digits.slice(1) : digits;
  let r = '+7';
  if (local.length > 0) r += ' (' + local.slice(0, Math.min(3, local.length));
  if (local.length >= 3) r += ') ' + local.slice(3, Math.min(6, local.length));
  if (local.length >= 6) r += '-' + local.slice(6, Math.min(8, local.length));
  if (local.length >= 8) r += '-' + local.slice(8, 10);
  return r;
}

const TIME_SLOTS = ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00'];

function getMinDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export default function TestDriveModal({ open, onClose }) {
  const { bikes } = useApp();

  const [bikeId, setBikeId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const trapRef = useFocusTrap(open);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      setSubmitted(false);
      setError(null);
      setName('');
      setPhone('');
      setBikeId('');
      setDate('');
      setTime('');
      return () => { document.body.style.overflow = ''; };
    }
  }, [open]);

  if (!open) return null;

  const selectedBike = bikeId ? bikes.find(b => b.id === Number(bikeId)) : null;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!date || !time) { setError('Выберите дату и время'); return; }
    if (phone.replace(/\D/g, '').length !== 11) { setError('Введите полный номер телефона'); return; }
    setLoading(true);
    setError(null);
    try {
      await submitApplication({
        name,
        phone,
        bikeId: selectedBike ? selectedBike.id : null,
        bikeName: selectedBike ? `${selectedBike.brand} ${selectedBike.name}` : null,
        requestType: 'Тест-драйв',
        comment: `Тест-драйв: ${date} в ${time}`,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div ref={trapRef} className="modal-overlay open" role="dialog" aria-modal="true" aria-label="Запись на тест-драйв" onClick={e => e.target.classList.contains('modal-overlay') && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <div className="modal-title">Запись на тест-драйв</div>
          <button className="modal-close" onClick={onClose} aria-label="Закрыть">✕</button>
        </div>
        <div className="modal-body">
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label>Мотоцикл</label>
                <select className={styles.input} value={bikeId} onChange={e => setBikeId(e.target.value)}>
                  <option value="">Любой / не определился</option>
                  {bikes.filter(b => b.stock > 0).map(b => (
                    <option key={b.id} value={b.id}>{b.brand} {b.name} — {b.year}</option>
                  ))}
                </select>
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label>Дата *</label>
                  <input className={styles.input} type="date" min={getMinDate()} value={date} onChange={e => setDate(e.target.value)} required />
                </div>
                <div className={styles.field}>
                  <label>Время *</label>
                  <div className={styles.timeSlots}>
                    {TIME_SLOTS.map(t => (
                      <button key={t} type="button" className={`${styles.timeSlot} ${time === t ? styles.timeSlotActive : ''}`} onClick={() => setTime(t)}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label>Ваше имя *</label>
                  <input className={styles.input} type="text" placeholder="Александр" required value={name} onChange={e => setName(e.target.value)} />
                </div>
                <div className={styles.field}>
                  <label>Телефон *</label>
                  <input className={styles.input} type="tel" placeholder="+7 (___) ___-__-__" required value={phone} onChange={e => setPhone(formatPhone(e.target.value))} inputMode="numeric" />
                </div>
              </div>

              <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', marginTop: 8, opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Отправка...' : 'Записаться на тест-драйв'}
              </button>
              {error && <p className={styles.error}>{error}</p>}
              <p className={styles.privacy}>
                Нажимая кнопку, вы соглашаетесь с{' '}
                <Link to="/privacy" target="_blank" className={styles.privacyLink}>политикой конфиденциальности</Link>.
              </p>
            </form>
          ) : (
            <div className={styles.success}>
              <div className={styles.successIcon}>✓</div>
              <h3>Вы записаны!</h3>
              <p>Тест-драйв: <strong>{date}</strong> в <strong>{time}</strong></p>
              <p>Менеджер свяжется с вами для подтверждения.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
