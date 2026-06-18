import styles from './Brands.module.css';

const BRANDS = [
  { name: 'Yamaha',   color: '#002D62' },
  { name: 'Kawasaki', color: '#006400' },
  { name: 'BMW',      color: '#1C69D4' },
  { name: 'Ducati',   color: '#CC0000' },
  { name: 'KTM',      color: '#FF6600' },
  { name: 'Triumph',  color: '#003082' },
  { name: 'Honda',    color: '#CC0000' },
  { name: 'Suzuki',   color: '#1A5276' },
];

export default function Brands() {
  const doubled = [...BRANDS, ...BRANDS];

  return (
    <section className={styles.section}>
      <div className={styles.eyebrow}>Работаем со всеми ведущими брендами</div>

      <div className={styles.track} aria-hidden="true">
        <div className={styles.marquee}>
          {doubled.map((b, i) => (
            <div className={styles.item} key={i}>
              <span className={styles.dot} style={{ background: b.color }}></span>
              <span className={styles.name}>{b.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
