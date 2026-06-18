import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import { submitApplication } from '../../api/client.js';
import useFocusTrap from '../../hooks/useFocusTrap.js';
import styles from './ApplicationModal.module.css';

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

function isPhoneComplete(val) {
  return val.replace(/\D/g, '').length === 11;
}

export default function ApplicationModal() {
  const { bikes, appModal, closeApp } = useApp();
  const bike = appModal.bikeId ? bikes.find(b => b.id === appModal.bikeId) : null;

  const [name, setName]              = useState('');
  const [phone, setPhone]            = useState('');
  const [requestType, setRequestType] = useState('Купить мотоцикл');
  const [submitted, setSubmitted]    = useState(false);
  const [loading, setLoading]        = useState(false);
  const [error, setError]            = useState(null);

  useEffect(() => {
    if (appModal.open) {
      document.body.style.overflow = 'hidden';
      setSubmitted(false);
      setError(null);
      setName('');
      setPhone('');
      setRequestType('Купить мотоцикл');
      setLoading(false);
      return () => { document.body.style.overflow = ''; };
    }
  }, [appModal.open, appModal.bikeId]);

  const trapRef = useFocusTrap(appModal.open);

  if (!appModal.open) return null;

  function handlePhoneChange(e) {
    setPhone(formatPhone(e.target.value));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const honeypot = e.target.querySelector('input[name="website"]');
    if (honeypot?.value) return;
    if (!isPhoneComplete(phone)) {
      setError('Введите полный номер телефона');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await submitApplication({
        bikeName: bike ? `${bike.brand} ${bike.name}` : null,
        bikeId:   bike ? bike.id : null,
        name,
        phone,
        requestType,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div ref={trapRef} className="modal-overlay open" role="dialog" aria-modal="true" aria-label="Оставить заявку" onClick={e => e.target.classList.contains('modal-overlay') && closeApp()}>
      <div className="modal-box">
        <div className="modal-header">
          <div className="modal-title">Оставить заявку</div>
          <button className="modal-close" onClick={closeApp} aria-label="Закрыть">✕</button>
        </div>
        <div className="modal-body">
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <div style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <div className={styles.field}>
                <label>Мотоцикл</label>
                <input
                  className={styles.input}
                  type="text"
                  value={bike ? `${bike.brand} ${bike.name}` : ''}
                  placeholder="Не выбран (любой)"
                  readOnly
                />
              </div>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label>Ваше имя *</label>
                  <input
                    className={styles.input}
                    type="text"
                    placeholder="Александр"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                  />
                </div>
                <div className={styles.field}>
                  <label>Телефон *</label>
                  <input
                    className={styles.input}
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    required
                    value={phone}
                    onChange={handlePhoneChange}
                    inputMode="numeric"
                  />
                </div>
              </div>
              <div className={styles.field}>
                <label>Тип обращения</label>
                <select className={styles.input} value={requestType} onChange={e => setRequestType(e.target.value)}>
                  <option>Купить мотоцикл</option>
                  <option>Тест-драйв</option>
                  <option>Кредит</option>
                  <option>Трейд-ин</option>
                  <option>Консультация</option>
                </select>
              </div>
              <button
                className="btn-primary"
                type="submit"
                disabled={loading}
                style={{ width: '100%', marginTop: '8px', opacity: loading ? 0.7 : 1 }}
              >
                {loading ? 'Отправка...' : 'Отправить заявку'}
              </button>
              {error && <p className={styles.error}>{error}</p>}
              <p className={styles.privacy}>
                Нажимая кнопку, вы соглашаетесь с{' '}
                <Link to="/privacy" target="_blank" className={styles.privacyLink}>
                  политикой конфиденциальности
                </Link>{' '}
                и даёте согласие на обработку персональных данных.
              </p>
            </form>
          ) : (
            <div className={styles.success}>
              <div className={styles.successIcon}>✓</div>
              <h3>Заявка принята!</h3>
              <p>Менеджер свяжется с вами в течение 15 минут.<br />Работаем с 9:00 до 21:00.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
